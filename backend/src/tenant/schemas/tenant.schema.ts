import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { User } from '../../users/schemas/user.schema';
import { Property } from '../../properties/schemas/property.schema';

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other',
}

export enum OccupationType {
  STUDENT = 'Student',
  EMPLOYED = 'Employed',
  SELF_EMPLOYED = 'Self_employed',
  UNEMPLOYED = 'Unemployed',
  OTHER = 'Other',
}

export enum BloodGroup {
  A_POSITIVE = 'A+',
  A_NEGATIVE = 'A-',
  B_POSITIVE = 'B+',
  B_NEGATIVE = 'B-',
  AB_POSITIVE = 'AB+',
  AB_NEGATIVE = 'AB-',
  O_POSITIVE = 'O+',
  O_NEGATIVE = 'O-',
}

export type TenantDocument = HydratedDocument<Tenant>;

@Schema({
  timestamps: true,
  collection: 'tenants',
})
export class Tenant {
  // ============================================================
  // TENANT ACCOUNT
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: false,
    unique: true,
    sparse: true,
  })
  user?: Types.ObjectId;

  // ============================================================
  // UNIQUE TENANT ID
  // ============================================================
  //
  // This is the identifier that a tenant gives to an owner.
  //
  // It identifies the tenant account.
  //
  // It does NOT mean that the tenant is linked to an owner.
  //
  // Linking happens separately through the LinkRequest flow.
  // ============================================================

  @Prop({
    type: String,
    unique: true,
    sparse: true,
    index: true,
  })
  tenantId?: string;

  // ============================================================
  // TENANT PERSONAL INFORMATION
  // ============================================================

  @Prop({ default: '' })
  aadhaar: string;

  @Prop()
  dob: Date;

  @Prop({ enum: Gender })
  gender: Gender;

  @Prop({ enum: BloodGroup })
  bloodGroup: BloodGroup;

  @Prop({ default: 'Indian' })
  nationality: string;

  // ============================================================
  // OCCUPATION
  // ============================================================

  @Prop({ enum: OccupationType })
  occupationType: OccupationType;

  @Prop({ default: '' })
  occupationDetail: string;

  @Prop({ default: '' })
  companyCollegeName: string;

  @Prop({ default: '' })
  companyCollegeAddress: string;

  // ============================================================
  // EMERGENCY CONTACT
  // ============================================================

  @Prop({ default: '' })
  emergencyContactName: string;

  @Prop({ default: '' })
  emergencyRelationship: string;

  @Prop({ default: '' })
  emergencyContactPhone: string;

  // ============================================================
  // ADDRESS
  // ============================================================

  @Prop({ default: '' })
  address: string;

  @Prop({ default: '' })
  city: string;

  @Prop({ default: '' })
  state: string;

  @Prop({ default: '' })
  pincode: string;

  // ============================================================
  // OWNER / PROPERTY LINK
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: false,
  })
  ownerId?: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: Property.name,
    required: false,
  })
  propertyId?: Types.ObjectId;

  // ============================================================
  // OWNER-SIDE TENANT INFORMATION
  // ============================================================

  @Prop()
  firstName: string;

  @Prop()
  lastName: string;

  @Prop()
  email: string;

  @Prop()
  phone: string;

  @Prop()
  governmentId: string;

  @Prop()
  roomNumber: string;

  @Prop()
  moveInDate: string;

  @Prop()
  leaseEndDate: string;

  @Prop()
  monthlyRent: number;

  @Prop()
  securityDepositPaid: number;

  // ============================================================
  // DOCUMENTS
  // ============================================================

  @Prop({
    type: [String],
    default: [],
  })
  documentUrls: string[];

  // ============================================================
  // STATUS
  // ============================================================

  @Prop({
    default: 'Active',
  })
  status: string;

  // ============================================================
  // UTILITIES
  // ============================================================

  @Prop({
    type: Object,
    default: {},
  })
  utilities: {
    electricityType?: string;
    electricityRate?: number;
    startingMeter?: number;
    fixedElectricity?: number;
    waterCharge?: number;
    parkingCharge?: number;
  };

  // ============================================================
  // OLD LINKING CODE
  // ============================================================
  //
  // Kept temporarily for compatibility with the old flow.
  //
  // This can be removed after LinkRequest migration is complete.
  // ============================================================

  @Prop({
    default: '',
  })
  linkingCode: string;
}

export const TenantSchema =
  SchemaFactory.createForClass(Tenant);