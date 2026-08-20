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
  collection: 'added_tenants',
})
export class Tenant {
  // CRITICAL FIX: Made required: false and added sparse: true
  // This allows the owner to create tenants manually before the tenant makes an account
  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: false,
    unique: true,
    sparse: true,
  })
  user?: Types.ObjectId;

  // ==========================
  // SHARED FIELDS / FRIEND'S SIDE
  // ==========================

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

  // Occupation
  @Prop({ enum: OccupationType })
  occupationType: OccupationType;

  @Prop({ default: '' })
  occupationDetail: string;

  @Prop({ default: '' })
  companyCollegeName: string;

  @Prop({ default: '' })
  companyCollegeAddress: string;

  // Emergency Contact
  @Prop({ default: '' })
  emergencyContactName: string;

  @Prop({ default: '' })
  emergencyRelationship: string;

  @Prop({ default: '' })
  emergencyContactPhone: string;

  // Address
  @Prop({ default: '' })
  address: string;

  @Prop({ default: '' })
  city: string;

  @Prop({ default: '' })
  state: string;

  @Prop({ default: '' })
  pincode: string;

  // ==========================
  // YOUR FIELDS (OWNER SIDE)
  // ==========================
  
  @Prop({ type: Types.ObjectId, ref: User.name }) 
  ownerId: Types.ObjectId;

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
  
  @Prop({ type: Types.ObjectId, ref: Property.name }) 
  propertyId: Types.ObjectId;
  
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
  
  @Prop({ type: [String], default: [] }) 
  documentUrls: string[];
  
  @Prop({ default: 'Active' }) 
  status: string;
  
  @Prop({ type: Object, default: {} })
  utilities: {
    electricityType?: string;
    electricityRate?: number;
    startingMeter?: number;
    fixedElectricity?: number;
    waterCharge?: number;
    parkingCharge?: number;
  };

  @Prop({ default: '' })
  linkingCode: string;
}

export const TenantSchema = SchemaFactory.createForClass(Tenant);