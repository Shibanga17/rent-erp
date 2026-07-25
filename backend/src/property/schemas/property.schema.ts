import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

import { Owner } from '../../owner/schemas/owner.schema';

export enum PropertyStatus {
  AVAILABLE = 'Available',
  OCCUPIED = 'Occupied',
  UNDER_MAINTENANCE = 'Under Maintenance',
  INACTIVE = 'Inactive',
}

export enum PropertyType {
  APARTMENT = 'Apartment',
  HOUSE = 'House',
  PG = 'PG',
  HOSTEL = 'Hostel',
}

export enum PreferredTenantType {
  ANY = 'Any',
  MALE = 'Male',
  FEMALE = 'Female',
  FAMILY = 'Family',
}

export enum PreferredOccupation {
  ANY = 'Any',
  STUDENT = 'Student',
  EMPLOYED = 'Employed',
  SELF_EMPLOYED = 'Self Employed',
}

export enum FurnishingType {
  FURNISHED = 'Fully Furnished',
  SEMI_FURNISHED = 'Semi Furnished',
  UNFURNISHED = 'Unfurnished',
}

export enum AdditionalBill {
  ELECTRICITY = 'Electricity',
  WATER = 'Water',
  MAINTENANCE = 'Maintenance',
  INTERNET = 'Internet / WiFi',
  GAS = 'Gas / Cylinder',
  GARBAGE = 'Garbage Collection',
  PARKING = 'Parking',
}

export type PropertyDocument = HydratedDocument<Property>;

@Schema({
  timestamps: true,
})
export class Property {
  @Prop({
    type: Types.ObjectId,
    ref: Owner.name,
    required: true,
  })
  owner: Types.ObjectId;

  @Prop({
    required: true,
    trim: true,
  })
  title: string;

  @Prop({
    default: '',
  })
  description: string;

  @Prop({
    enum: PropertyType,
    required: true,
  })
  propertyType: PropertyType;

  @Prop({
    enum: PropertyStatus,
    default: PropertyStatus.AVAILABLE,
  })
  status: PropertyStatus;

  @Prop()
  availableFrom: Date;

  @Prop({
    required: true,
    min: 0,
  })
  monthlyRent: number;

  @Prop({
    default: 0,
    min: 0,
  })
  securityDeposit: number;

  @Prop({
    enum: PreferredTenantType,
    default: PreferredTenantType.ANY,
  })
  preferredTenantType: PreferredTenantType;

  @Prop({
    enum: PreferredOccupation,
    default: PreferredOccupation.ANY,
  })
  preferredOccupation: PreferredOccupation;

  @Prop({
    required: true,
  })
  address: string;

  @Prop({
    required: true,
  })
  city: string;

  @Prop({
    required: true,
  })
  state: string;

  @Prop({
    required: true,
  })
  pincode: string;

  @Prop({
    default: 1,
    min: 0,
  })
  bedrooms: number;

  @Prop({
    default: 1,
    min: 0,
  })
  bathrooms: number;

  @Prop({
    default: 1,
    min: 0,
  })
  kitchens: number;

  @Prop({
    default: 0,
    min: 0,
  })
  sizeSqFt: number;

  @Prop({
    default: '',
  })
  floor: string;

  @Prop({
    enum: FurnishingType,
    default: FurnishingType.UNFURNISHED,
  })
  furnishing: FurnishingType;

  

  @Prop({
    default: false,
  })
  parking: boolean;

  @Prop({
    default: false,
  })
  balcony: boolean;

  @Prop({
    default: false,
  })
  petsAllowed: boolean;

  @Prop({
    default: false,
  })
  wifiIncluded: boolean;

  @Prop({
    default: false,
  })
  powerBackup: boolean;

  @Prop({
    default: false,
  })
  cctv: boolean;

@Prop({
  type: [String],
  enum: AdditionalBill,
  default: [],
})
additionalBills: AdditionalBill[];

  @Prop({
    type: [String],
    default: [],
  })
  amenities: string[];

  @Prop({
    type: [String],
    default: [],
  })
  images: string[];
}

export const PropertySchema = SchemaFactory.createForClass(Property);