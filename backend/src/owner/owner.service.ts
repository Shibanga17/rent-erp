import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model, Types } from 'mongoose';

import { Owner, OwnerDocument } from './schemas/owner.schema';

@Injectable()
export class OwnerService {
  constructor(
    @InjectModel(Owner.name)
    private ownerModel: Model<OwnerDocument>,
  ) {}

  async create(userId: Types.ObjectId) {
    return this.ownerModel.create({
      user: userId,
    });
  }


  // ============================================================
  // PROPERTY OWNER DISPLAY - ADDED FOR PROPERTY DETAILS PAGE
  // ============================================================
  // Resolves Property.owner (Owner._id) to the associated User.
  // This section is isolated from the existing Owner logic.
  // ============================================================

  async findById(ownerId: string) {
    return this.ownerModel
      .findById(ownerId)
      .populate(
        'user',
        'name phone email profilePicture email_verified createdAt',
      )
      .exec();
  }

  // ============================================================
  // END PROPERTY OWNER DISPLAY
  // ============================================================


}