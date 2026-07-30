import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model, Types } from 'mongoose';

import {
  Property,
  PropertyDocument,
} from '../properties/schemas/property.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

import {
  Lease,
  LeaseDocument,
  LeaseStatus,
} from '../lease/schemas/lease.schema';

import {
  Tenant,
  TenantDocument,
} from './schemas/tenant.schema';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,

    @InjectModel(Property.name)
    private readonly propertyModel: Model<PropertyDocument>,

    @InjectModel(Lease.name)
    private readonly leaseModel: Model<LeaseDocument>,
  ) {}

async create(userId: string | Types.ObjectId): Promise<Tenant> {
  const objectId =
    typeof userId === 'string'
      ? new Types.ObjectId(userId)
      : userId;

  const existingTenant = await this.tenantModel.findOne({
    user: objectId,
  });

  if (existingTenant) {
    return existingTenant;
  }

  const tenant = new this.tenantModel({
    user: objectId,
  });

  return tenant.save();
}

  async findByUserId(userId: string): Promise<Tenant | null> {
    return this.tenantModel.findOne({
      user: new Types.ObjectId(userId),
    });
  }

  async getDashboard(userId: string) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const tenant = await this.tenantModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!tenant) {
      throw new NotFoundException('Tenant profile not found');
    }

    const lease = await this.leaseModel
      .findOne({
        primaryTenant: tenant._id,
        status: LeaseStatus.ACTIVE,
      })
      .populate('property');

    const property = lease?.property ?? null;

    const recommendedProperties = await this.propertyModel
      .find({
        status: 'Available',
      })
      .limit(6);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profilePicture: user.profilePicture,
        profileCompleted: user.profileCompleted,
      },

      tenant: {
        id: tenant._id,
        occupationType: tenant.occupationType,
        occupationDetail: tenant.occupationDetail,
        companyCollegeName: tenant.companyCollegeName,
        companyCollegeAddress: tenant.companyCollegeAddress,
        emergencyContactName: tenant.emergencyContactName,
        emergencyContactPhone: tenant.emergencyContactPhone,
      },

      lease,

      property,

      recommendedProperties,
    };
  }
}