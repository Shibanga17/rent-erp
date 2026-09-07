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
  Owner,
  OwnerDocument,
} from './schemas/owner.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

@Injectable()
export class OwnerService {
  constructor(
    @InjectModel(Owner.name)
    private readonly ownerModel: Model<OwnerDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  // ============================================================
  // CREATE OWNER
  // ============================================================

  async create(userId: Types.ObjectId) {
    return this.ownerModel.create({
      user: userId,
    });
  }

  // ============================================================
  // GET OWNER PROFILE
  // ============================================================

  async getProfile(userId: string) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Changed to 'let' so we can dynamically assign it if it's missing
    let owner = await this.ownerModel.findOne({
      user: user._id,
    });

    // ==========================================================
    // AUTO-CREATE OWNER PROFILE IF IT DOESN'T EXIST
    // ==========================================================
    if (!owner) {
      owner = await this.create(user._id as Types.ObjectId);
    }

    return {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        profilePicture: user.profilePicture,
        emailVerified: user.emailVerified,
        phoneVerified: user.phoneVerified,
      },

      owner: {
        _id: owner._id,
      },
    };
  }

  // ============================================================
  // UPDATE OWNER PROFILE
  // ============================================================

  async updateProfile(userId: string, body: any) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // ==========================
    // UPDATE USER INFORMATION
    // ==========================

    if (body.name !== undefined) {
      user.name = body.name;
    }

    if (body.email !== undefined) {
      user.email = body.email;
    }

    if (body.phone !== undefined) {
      user.phone = body.phone;
    }

    if (body.profilePicture !== undefined) {
      user.profilePicture = body.profilePicture;
    }

    await user.save();

    return this.getProfile(userId);
  }

  // ============================================================
  // PROPERTY OWNER DISPLAY
  // ============================================================

  async findById(ownerId: string) {
    return this.ownerModel
      .findById(ownerId)
      .populate(
        'user',
        `
        name
        phone
        email
        profilePicture
        emailVerified
        phoneVerified
        createdAt
        `,
      )
      .exec();
  }
}