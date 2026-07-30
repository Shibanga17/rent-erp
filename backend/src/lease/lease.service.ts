import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { CreateLeaseDto } from './dto/create-lease.dto';
import { UpdateLeaseDto } from './dto/update-lease.dto';
import { Lease, LeaseDocument } from './schemas/lease.schema';

@Injectable()
export class LeaseService {
  constructor(
    @InjectModel(Lease.name)
    private readonly leaseModel: Model<LeaseDocument>,
  ) {}

  async create(createLeaseDto: CreateLeaseDto): Promise<Lease> {
    const lease = new this.leaseModel(createLeaseDto);
    return lease.save();
  }

  async findAll(): Promise<Lease[]> {
    return this.leaseModel
      .find()
      .populate('property')
      .populate('primaryTenant')
      .exec();
  }

  async findOne(id: string): Promise<Lease> {
    const lease = await this.leaseModel
      .findById(id)
      .populate('property')
      .populate('primaryTenant')
      .exec();

    if (!lease) {
      throw new NotFoundException('Lease not found');
    }

    return lease;
  }

  async update(
    id: string,
    updateLeaseDto: UpdateLeaseDto,
  ): Promise<Lease> {
    const lease = await this.leaseModel.findByIdAndUpdate(
      id,
      updateLeaseDto,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!lease) {
      throw new NotFoundException('Lease not found');
    }

    return lease;
  }

  async remove(id: string): Promise<{ message: string }> {
    const lease = await this.leaseModel.findByIdAndDelete(id);

    if (!lease) {
      throw new NotFoundException('Lease not found');
    }

    return {
      message: 'Lease deleted successfully',
    };
  }
}