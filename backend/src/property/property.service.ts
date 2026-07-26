import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
} from 'mongoose';

import { CreatePropertyDto } from './dto/create-property.dto';

import {
  Property,
  PropertyDocument,
} from './schemas/property.schema';

import {
  Owner,
  OwnerDocument,
} from '../owner/schemas/owner.schema';

@Injectable()
export class PropertyService {
  constructor(
    @InjectModel(Property.name)
    private readonly propertyModel: Model<PropertyDocument>,

    @InjectModel(Owner.name)
    private readonly ownerModel: Model<OwnerDocument>,
  ) {}

  async create(
    userId: string,
    createPropertyDto: CreatePropertyDto,
  ) {
    const owner = await this.ownerModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!owner) {
      throw new NotFoundException(
        'Owner profile not found.',
      );
    }

    return this.propertyModel.create({
      ...createPropertyDto,
      owner: owner._id,
    });
  }

  async findAll() {
    return this.propertyModel
      .find()
      .populate('owner');
  }

  async findById(id: string) {
    const property =
      await this.propertyModel
        .findById(id)
        .populate('owner');

    if (!property) {
      throw new NotFoundException(
        'Property not found.',
      );
    }

    return property;
  }


  async findMyProperties(userId: string) {
    const owner = await this.ownerModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!owner) {
      throw new NotFoundException(
        'Owner profile not found.',
      );
    }

    return this.propertyModel.find({
      owner: owner._id,
    });
  }

  async update(
    userId: string,
    propertyId: string,
    updateData: Partial<CreatePropertyDto>,
  ) {
    const owner = await this.ownerModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!owner) {
      throw new NotFoundException(
        'Owner profile not found.',
      );
    }

    const property =
      await this.propertyModel.findById(propertyId);

    if (!property) {
      throw new NotFoundException(
        'Property not found.',
      );
    }

    if (
      property.owner.toString() !==
      owner._id.toString()
    ) {
      throw new ForbiddenException(
        'You do not own this property.',
      );
    }

    Object.assign(property, updateData);

    return property.save();
  }

  async delete(
    userId: string,
    propertyId: string,
  ) {
    const owner = await this.ownerModel.findOne({
      user: new Types.ObjectId(userId),
    });

    if (!owner) {
      throw new NotFoundException(
        'Owner profile not found.',
      );
    }

    const property =
      await this.propertyModel.findById(propertyId);

    if (!property) {
      throw new NotFoundException(
        'Property not found.',
      );
    }

    if (
      property.owner.toString() !==
      owner._id.toString()
    ) {
      throw new ForbiddenException(
        'You do not own this property.',
      );
    }

    await property.deleteOne();

    return {
      message: 'Property deleted successfully.',
    };
  }
}