import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { User } from '../../users/schemas/user.schema';
import { Tenant } from '../../tenant/schemas/tenant.schema';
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
  // OWNER
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    index: true,
  })
  ownerId: Types.ObjectId;

  // ============================================================
  // TENANT
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: Tenant.name,
    required: true,
    index: true,
  })
  tenantId: Types.ObjectId;

  // ============================================================
  // PROPERTY
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: Property.name,
    required: true,
  })
  propertyId: Types.ObjectId;

  // ============================================================
  // PROPOSED TENANCY TERMS
  // ============================================================

  @Prop({
    required: true,
  })
  roomNumber: string;

  @Prop({
    required: true,
  })
  monthlyRent: number;

  @Prop()
  securityDeposit?: number;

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
    type: String,
    enum: LinkRequestStatus,
    default: LinkRequestStatus.PENDING,
    index: true,
  })
  status: LinkRequestStatus;

  // ============================================================
  // RESPONSE INFORMATION
  // ============================================================

  @Prop()
  respondedAt?: Date;

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
  })
  respondedBy?: Types.ObjectId;
}

export const LinkRequestSchema =
  SchemaFactory.createForClass(LinkRequest);