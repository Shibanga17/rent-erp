import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
} from 'mongoose';

import {
  Tenant,
  TenantDocument,
} from './schemas/tenant.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(userId: Types.ObjectId) {
    return this.tenantModel.create({
      user: userId,
    });
  }

  async getDashboard(userId: string) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found.',
      );
    }

    const tenant = await this.tenantModel.findOne({
      user: user._id,
    });

    if (!tenant) {
      throw new NotFoundException(
        'Tenant profile not found.',
      );
    }

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profilePicture: user.profilePicture,
        emailVerified: user.emailVerified,
        phoneVerified: user.phoneVerified,
        profileCompleted: user.profileCompleted,
      },

      lease: null,

      nextPayment: null,

      maintenance: {
        openRequests: 0,
      },

      notifications: [],

      recentActivity: [],
    };
  }
}