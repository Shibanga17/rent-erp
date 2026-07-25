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
}