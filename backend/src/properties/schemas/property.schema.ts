import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type PropertyDocument = HydratedDocument<Property>;

@Schema({ timestamps: true })
export class Property {
  @Prop({ required: true, trim: true }) title: string;
  @Prop({ trim: true }) description: string;
  @Prop({ required: true }) propertyType: string;
  @Prop({ required: true }) status: string;
  @Prop() availableFrom: string;

  @Prop({ required: true }) monthlyRent: number;
  @Prop() securityDeposit: number;

  @Prop({ default: 'Any' }) preferredTenantType: string;
  @Prop({ default: 'Any' }) preferredOccupation: string;

  // Location fields (Flat, exactly like your frontend)
  @Prop({ required: true, trim: true }) address: string;
  @Prop({ required: true, trim: true }) city: string;
  @Prop({ required: true, trim: true }) state: string;
  @Prop({ required: true, trim: true }) pincode: string;

  // Specs
  @Prop() bedrooms: number;
  @Prop() bathrooms: number;
  @Prop() kitchens: number;
  @Prop() sizeSqFt: number;
  @Prop() floor: string;
  @Prop() furnishing: string;

  // Amenities Booleans
  @Prop({ default: false }) parking: boolean;
  @Prop({ default: false }) balcony: boolean;
  @Prop({ default: false }) petsAllowed: boolean;
  @Prop({ default: false }) wifiIncluded: boolean;
  @Prop({ default: false }) powerBackup: boolean;
  @Prop({ default: false }) cctv: boolean;

  // Arrays
  @Prop([String]) additionalBills: string[];
  @Prop([String]) amenities: string[];
  @Prop([String]) images: string[];

  // Made optional temporarily until we set up backend JWT extraction <- extraction implemented!

  //Change ownerId to owner
  @Prop({ type: Types.ObjectId, ref: 'User', required:true, }) owner: Types.ObjectId; 
}

export const PropertySchema = SchemaFactory.createForClass(Property);