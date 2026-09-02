import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
  isValidObjectId,
} from 'mongoose';

import {
  Maintenance,
  MaintenanceDocument,
  MaintenanceStatus,
  MaintenancePriority,
} from './schemas/maintenance.schema';

import {
  Tenant,
  TenantDocument,
} from '../tenant/schemas/tenant.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

import {
  CreateMaintenanceDto,
} from './dto/create-maintenance.dto';

@Injectable()
export class MaintenanceService {
  constructor(
    @InjectModel(Maintenance.name)
    private readonly maintenanceModel:
      Model<MaintenanceDocument>,

    @InjectModel(Tenant.name)
    private readonly tenantModel:
      Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel:
      Model<UserDocument>,
  ) {}

  // =====================================================
  // RESOLVE TENANT
  // =====================================================

  private async resolveTenant(
    userId: string,
  ): Promise<TenantDocument | null> {
    if (!isValidObjectId(userId)) {
      return null;
    }

    const objectId =
      new Types.ObjectId(userId);

    // Primary relationship.
    let tenant =
      await this.tenantModel.findOne({
        user: objectId,
      });

    if (tenant) {
      return tenant;
    }

    // Legacy relationship.
    const user =
      await this.userModel
        .findById(objectId)
        .select('linkingCode');

    if (!user?.linkingCode) {
      return null;
    }

    tenant =
      await this.tenantModel.findOne({
        linkingCode:
          user.linkingCode,
      });

    if (
      tenant &&
      !tenant.user
    ) {
      tenant.user = objectId;

      await tenant.save();
    }

    return tenant;
  }

  // =====================================================
  // CREATE
  // =====================================================

  async create(
    userId: string,
    dto: CreateMaintenanceDto,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    /*
     * Creating a maintenance request requires
     * a real tenant.
     */
    if (!tenant) {
      throw new NotFoundException(
        'Please link your tenant account before creating a maintenance request.',
      );
    }

    if (!tenant.propertyId) {
      throw new NotFoundException(
        'No property is linked to this tenant.',
      );
    }

    return this.maintenanceModel.create({
      tenantId:
        tenant._id,

      propertyId:
        tenant.propertyId,

      issue:
        dto.issue,

      description:
        dto.description,

      priority:
        dto.priority,

      status:
        MaintenanceStatus.PENDING,
    });
  }

  // =====================================================
  // TENANT REQUESTS
  // =====================================================

  async getTenantRequests(
    userId: string,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    /*
     * IMPORTANT:
     *
     * No linked tenant is NOT an error.
     *
     * Return an empty list so the frontend
     * can render the maintenance page normally.
     */
    if (!tenant) {
      return [];
    }

    return this.maintenanceModel
      .find({
        tenantId:
          tenant._id,
      })
      .populate(
        'propertyId',
        'title city state',
      )
      .sort({
        createdAt: -1,
      })
      .exec();
  }

  // =====================================================
  // OWNER REQUESTS
  // =====================================================

  async getOwnerRequests(
    userId: string,
  ) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenants =
      await this.tenantModel
        .find({
          ownerId:
            user._id,
        })
        .select(
          '_id firstName lastName propertyId',
        )
        .lean();

    if (
      tenants.length === 0
    ) {
      return [];
    }

    const tenantIds =
      tenants.map(
        (tenant) =>
          tenant._id,
      );

    return this.maintenanceModel
      .find({
        tenantId: {
          $in: tenantIds,
        },
      })
      .populate(
        'tenantId',
        'firstName lastName roomNumber',
      )
      .populate(
        'propertyId',
        'title city state',
      )
      .sort({
        createdAt: -1,
      })
      .lean()
      .exec();
  }

  // =====================================================
  // DELETE TENANT REQUEST
  // =====================================================

  async delete(
    userId: string,
    maintenanceId: string,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      throw new NotFoundException(
        'Please link your tenant account first.',
      );
    }

    const request =
      await this.maintenanceModel.findOne({
        _id:
          maintenanceId,

        tenantId:
          tenant._id,
      });

    if (!request) {
      throw new NotFoundException(
        'Maintenance request not found.',
      );
    }

    await this.maintenanceModel.deleteOne({
      _id:
        request._id,
    });

    return {
      success: true,

      message:
        'Maintenance request deleted successfully.',
    };
  }

  // =====================================================
  // UPDATE
  // OWNER ONLY
  // =====================================================

  async update(
    userId: string,
    maintenanceId: string,
    body: {
      status?: MaintenanceStatus;
      priority?: MaintenancePriority;
      ownerNote?: string;
    },
  ) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const request =
      await this.maintenanceModel.findById(
        maintenanceId,
      );

    if (!request) {
      throw new NotFoundException(
        'Maintenance request not found.',
      );
    }

    const tenant =
      await this.tenantModel.findById(
        request.tenantId,
      );

    if (!tenant) {
      throw new NotFoundException(
        'Tenant not found.',
      );
    }

    if (
      tenant.ownerId?.toString() !==
      user._id.toString()
    ) {
      throw new NotFoundException(
        'You are not authorized to update this maintenance request.',
      );
    }

    if (
      body.status !== undefined
    ) {
      request.status =
        body.status;
    }

    if (
      body.priority !== undefined
    ) {
      request.priority =
        body.priority;
    }

    if (
      body.ownerNote !== undefined
    ) {
      request.ownerNote =
        body.ownerNote;
    }

    await request.save();

    return request;
  }
}