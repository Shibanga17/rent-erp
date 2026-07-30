import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { User } from '../../users/schemas/user.schema';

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
})
export class Tenant {
  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    unique: true,
  })
  user: Types.ObjectId;

  // ==========================
  // Identity
  // ==========================

  @Prop({
    default: '',
  })
  aadhaar: string;

  @Prop()
  dob: Date;

  @Prop({
    enum: Gender,
  })
  gender: Gender;

  @Prop({
    enum: BloodGroup,
  })
  bloodGroup: BloodGroup;

  @Prop({
    default: 'Indian',
  })
  nationality: string;

  // ==========================
  // Occupation
  // ==========================

  @Prop({
    enum: OccupationType,
  })
  occupationType: OccupationType;

  @Prop({
    default: '',
  })
  occupationDetail: string;

  @Prop({
    default: '',
  })
  companyCollegeName: string;

  @Prop({
    default: '',
  })
  companyCollegeAddress: string;

  // ==========================
  // Emergency Contact
  // ==========================

  @Prop({
    default: '',
  })
  emergencyContactName: string;

  @Prop({
    default: '',
  })
  emergencyRelationship: string;

  @Prop({
    default: '',
  })
  emergencyContactPhone: string;

  // ==========================
  // Address
  // ==========================

  @Prop({
    default: '',
  })
  address: string;

  @Prop({
    default: '',
  })
  city: string;

  @Prop({
    default: '',
  })
  state: string;

  @Prop({
    default: '',
  })
  pincode: string;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);