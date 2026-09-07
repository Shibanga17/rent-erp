import {
  Prop,
  Schema,
  SchemaFactory,
} from '@nestjs/mongoose';

import {
  HydratedDocument,
  Types,
} from 'mongoose';

import { User } from '../../users/schemas/user.schema';
import { Tenant } from '../../tenant/schemas/tenant.schema';
import { Property } from '../../properties/schemas/property.schema';

export type LeaseDocument =
  HydratedDocument<Lease>;

export enum LeaseStatus {
  ACTIVE = 'ACTIVE',
  ENDED = 'ENDED',
  TERMINATED = 'TERMINATED',
}

@Schema({
  timestamps: true,
  collection: 'leases',
})
export class Lease {
  // ============================================================
  // TENANT
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: Tenant.name,
    required: true,
    unique: true,
    index: true,
  })
  tenant: Types.ObjectId;

  // ============================================================
  // OWNER
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    index: true,
  })
  owner: Types.ObjectId;

  // ============================================================
  // PROPERTY
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: Property.name,
    required: true,
  })
  property: Types.ObjectId;

  // ============================================================
  // UNIT / ROOM
  // ============================================================

  @Prop({
    required: true,
  })
  roomNumber: string;

  // ============================================================
  // FINANCIAL TERMS
  // ============================================================

  @Prop({
    required: true,
    min: 0,
  })
  rent: number;

  @Prop({
    required: false,
    min: 0,
  })
  securityDeposit?: number;

  // ============================================================
  // DATES
  // ============================================================

  @Prop()
  leaseStartDate?: string;

  @Prop()
  leaseEndDate?: string;

  // ============================================================
  // BILL RESPONSIBILITIES
  // ============================================================

  @Prop({
    type: Object,
    default: {},
  })
  bills: Record<string, string>;

  // ============================================================
  // STATUS
  // ============================================================

  @Prop({
    enum: Object.values(LeaseStatus),
    default: LeaseStatus.ACTIVE,
    index: true,
  })
  status: LeaseStatus;

  // ============================================================
  // PDF
  // ============================================================

  @Prop()
  pdfUrl?: string;

  // ============================================================
  // SOURCE LINK REQUEST
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: 'LinkRequest',
    required: false,
  })
  linkRequestId?: Types.ObjectId;
}

export const LeaseSchema =
  SchemaFactory.createForClass(Lease);