import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { Property } from '../../properties/schemas/property.schema';
import { Tenant } from '../../tenant/schemas/tenant.schema';

export type LeaseDocument = HydratedDocument<Lease>;

export enum LeaseStatus {
  ACTIVE = 'Active',
  EXPIRED = 'Expired',
  TERMINATED = 'Terminated',
}

@Schema({
  timestamps: true,
})
export class Lease {
  @Prop({
    type: Types.ObjectId,
    ref: Property.name,
    required: true,
  })
  property: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: Tenant.name,
    required: true,
  })
  primaryTenant: Types.ObjectId;

  @Prop({
    required: true,
    min: 0,
  })
  securityDeposit: number;

  @Prop({
    required: true,
    min: 0,
  })
  monthlyRent: number;

  @Prop({
    required: true,
  })
  startDate: Date;

  @Prop({
    required: true,
  })
  endDate: Date;

  @Prop({
    default: 1,
    min: 1,
  })
  occupantCount: number;

  @Prop({
    enum: LeaseStatus,
    default: LeaseStatus.ACTIVE,
  })
  status: LeaseStatus;
}

export const LeaseSchema = SchemaFactory.createForClass(Lease);