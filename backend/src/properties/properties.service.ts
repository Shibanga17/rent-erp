import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Property, PropertyDocument } from './schemas/property.schema';
import { CreatePropertyDto } from './dto/create-property.dto';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectModel(Property.name) private propertyModel: Model<PropertyDocument>,
  ) {}

  /*async create(createPropertyDto: CreatePropertyDto): Promise<Property> {
    const createdProperty = new this.propertyModel(createPropertyDto);
    return createdProperty.save();
  } This is old code */

  // new create()

  async create(
  createPropertyDto: CreatePropertyDto,
  userId: string,
): Promise<Property> {

  if(!userId) {
    throw new Error(
      'Authenticated user ID is missing.',
    );
  }

  if (!Types.ObjectId.isValid(userId))  {
    throw new Error(
      'Authenticated user ID is invalid.',
    );
  }
  const createdProperty =
    new this.propertyModel({
      ...createPropertyDto,

      // ============================================================
      // PROPERTY OWNER - DERIVED FROM AUTHENTICATED USER
      // ============================================================

      owner: new Types.ObjectId(userId),

      // ============================================================
      // END PROPERTY OWNER
      // ============================================================
    });


    const savedProperty =
  await createdProperty.save();


return savedProperty;

  return createdProperty.save();
}

  async findAll(): Promise<Property[]> {
    // This tells MongoDB to find all properties and return them
    return this.propertyModel.find().exec();
  }

  async findAllByOwner(ownerId: string): Promise<Property[]> {
    return this.propertyModel.find({ ownerId }).exec();
  }

  async findOne(id: string): Promise<Property> {
    const property = await this.propertyModel.findById(id).exec();
    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }
    return property;
  }
}