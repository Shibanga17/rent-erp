import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import {
  Maintenance,
  MaintenanceDocument,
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

    throw new Error(
      'Owner maintenance lookup not implemented yet.',
    );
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
}