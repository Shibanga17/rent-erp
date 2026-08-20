import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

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
  // CREATE
  // =====================================================

  async create(
    userId: string,
    dto: CreateMaintenanceDto,
  ) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    if (!user.linkingCode) {
      throw new NotFoundException(
        'Your account is not linked to a tenant.',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        linkingCode: user.linkingCode,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Linked tenant not found.',
      );
    }

    if (!tenant.propertyId) {
      throw new NotFoundException(
        'No property is linked to this tenant.',
      );
    }

    return this.maintenanceModel.create({
      tenantId: tenant._id,
      propertyId: tenant.propertyId,

      issue: dto.issue,
      description: dto.description,
      priority: dto.priority,

      // Explicitly start every new request as Pending
      status: MaintenanceStatus.PENDING,
    });
  }

  // =====================================================
  // TENANT REQUESTS
  // =====================================================

  async getTenantRequests(
    userId: string,
  ) {
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    if (!user.linkingCode) {
      throw new NotFoundException(
        'Your account is not linked to a tenant.',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        linkingCode: user.linkingCode,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Linked tenant not found.',
      );
    }

    /*
     * IMPORTANT:
     *
     * Do NOT filter by status here.
     *
     * The tenant must see:
     *
     * Pending
     * In Progress
     * Completed
     * Cancelled
     *
     * The status stored in MongoDB is the
     * single source of truth.
     */

    return this.maintenanceModel
      .find({
        tenantId: tenant._id,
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

    /*
     * Find all tenants belonging to this owner.
     */

    const tenants =
      await this.tenantModel
        .find({
          ownerId: user._id,
        })
        .select(
          '_id firstName lastName propertyId',
        )
        .lean();

    if (tenants.length === 0) {
      return [];
    }

    const tenantIds = tenants.map(
      (tenant) => tenant._id,
    );

    /*
     * Get ALL maintenance requests belonging
     * to those tenants.
     *
     * Do NOT remove Completed requests.
     */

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
    const user =
      await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    /*
     * Delete is currently restricted to the
     * tenant who owns the request.
     */

    if (!user.linkingCode) {
      throw new NotFoundException(
        'Your account is not linked to a tenant.',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        linkingCode: user.linkingCode,
      });

    if (!tenant) {
      throw new NotFoundException(
        'Linked tenant not found.',
      );
    }

    const request =
      await this.maintenanceModel.findOne({
        _id: maintenanceId,
        tenantId: tenant._id,
      });

    if (!request) {
      throw new NotFoundException(
        'Maintenance request not found.',
      );
    }

    await this.maintenanceModel.deleteOne({
      _id: request._id,
    });

    return {
      success: true,
      message:
        'Maintenance request deleted successfully.',
    };
  }

  // =====================================================
  // UPDATE MAINTENANCE REQUEST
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

    /*
     * Find all tenants belonging to this owner.
     */

    const tenants =
      await this.tenantModel
        .find({
          ownerId: user._id,
        })
        .select('_id')
        .lean();

    if (tenants.length === 0) {
      throw new NotFoundException(
        'No tenants linked to this owner.',
      );
    }

    const tenantIds = tenants.map(
      (tenant) => tenant._id,
    );

    /*
     * Find the maintenance request only if
     * it belongs to one of this owner's tenants.
     */

    const request =
      await this.maintenanceModel.findOne({
        _id: maintenanceId,
        tenantId: {
          $in: tenantIds,
        },
      });

    if (!request) {
      throw new NotFoundException(
        'Maintenance request not found.',
      );
    }

    // ===================================================
    // UPDATE STATUS
    // ===================================================

    if (body.status !== undefined) {
      request.status = body.status;

      /*
       * If completed, record the completion time.
       */

      if (
        body.status ===
        MaintenanceStatus.COMPLETED
      ) {
        request.completedAt = new Date();
      }

      /*
       * If moved back from Completed to another
       * status, remove the completion timestamp.
       */

      else {
        request.completedAt = undefined;
      }
    }

    // ===================================================
    // UPDATE PRIORITY
    // ===================================================

    if (body.priority !== undefined) {
      request.priority = body.priority;
    }

    // ===================================================
    // UPDATE OWNER NOTE
    // ===================================================

    if (body.ownerNote !== undefined) {
      request.ownerNote =
        body.ownerNote;
    }

    // ===================================================
    // SAVE
    // ===================================================

    await request.save();

    // ===================================================
    // RETURN UPDATED REQUEST
    // ===================================================

    /*
     * Return the updated document with the same
     * tenant/property information that the owner
     * page needs.
     */

    return this.maintenanceModel
      .findById(request._id)
      .populate(
        'tenantId',
        'firstName lastName roomNumber',
      )
      .populate(
        'propertyId',
        'title city state',
      )
      .exec();
  }
}