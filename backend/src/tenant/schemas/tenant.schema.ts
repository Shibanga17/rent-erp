import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { User } from '../../users/schemas/user.schema';

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
}

export enum OccupationType {
  STUDENT = 'Student',
  EMPLOYED = 'Employed',
  SELF_EMPLOYED = 'Self_employed',
  UNEMPLOYED = 'Unemployed',
  OTHER = 'Other',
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

  @Prop({
    default: '',
  })
  emergencyContactPhone: string;

  @Prop({
    default: '',
  })
  emergencyContactName: string;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);