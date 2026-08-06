import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type TenantDocDocument = HydratedDocument<TenantDoc>;

export enum TenantDocType {
  AADHAAR = 'AADHAAR',
  PAN = 'PAN',
  PASSPORT = 'PASSPORT',
  STUDENT_ID = 'STUDENT_ID',
  EMPLOYEE_ID = 'EMPLOYEE_ID',
  LEASE_AGREEMENT = 'LEASE_AGREEMENT',
  POLICE_VERIFICATION = 'POLICE_VERIFICATION',
  OTHER = 'OTHER',
}

@Schema({
  timestamps: true,
})
export class TenantDoc {

  @Prop({
    type: Types.ObjectId,
    ref: 'Tenant',
    required: true,
  })
  tenantId: Types.ObjectId;

  @Prop({
    enum: TenantDocType,
    required: true,
  })
  type: TenantDocType;

  @Prop({
    required: true,
  })
  originalName: string;

  @Prop({
    required: true,
  })
  mimeType: string;

  @Prop({
    required: true,
  })
  size: number;

  @Prop({
    required: true,
  })
  url: string;

  @Prop({
    required: true,
  })
  publicId: string;

  @Prop({
    default: false,
  })
  verified: boolean;

  @Prop({
    default: null,
  })
  verifiedAt?: Date;

  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    default: null,
  })
  verifiedBy?: Types.ObjectId;
}

export const TenantDocSchema =
SchemaFactory.createForClass(TenantDoc);