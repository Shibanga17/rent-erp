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
import { Tenant } from './tenant.schema';
import { Property } from '../../properties/schemas/property.schema';

export type LinkRequestDocument =
  HydratedDocument<LinkRequest>;

export enum LinkRequestStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

@Schema({
  timestamps: true,
  collection: 'link_requests',
})
export class LinkRequest {
  // ============================================================
  // TENANT
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: Tenant.name,
    required: true,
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
  // PROPOSED TENANCY TERMS
  // ============================================================

  @Prop({
    required: true,
  })
  roomNumber: string;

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

  @Prop({
    required: false,
  })
  leaseStartDate?: string;

  @Prop({
    required: false,
  })
  leaseEndDate?: string;

  // Flexible for now.
  //
  // Example:
  // {
  //   electricity: "TENANT",
  //   water: "OWNER",
  //   parking: "TENANT"
  // }

  @Prop({
    type: Object,
    default: {},
  })
  bills: Record<string, string>;

  // ============================================================
  // REQUEST STATUS
  // ============================================================

  @Prop({
    enum: Object.values(LinkRequestStatus),
    default: LinkRequestStatus.PENDING,
    index: true,
  })
  status: LinkRequestStatus;

  // ============================================================
  // RESPONSE INFORMATION
  // ============================================================

  @Prop()
  respondedAt?: Date;
}

export const LinkRequestSchema =
  SchemaFactory.createForClass(LinkRequest);