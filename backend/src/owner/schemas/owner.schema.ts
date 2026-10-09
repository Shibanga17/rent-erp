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

export type OwnerDocument = HydratedDocument<Owner>;

@Schema({
  timestamps: true,
})
export class Owner {
  // ============================================================
  // USER RELATION
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    unique: true,
  })
  user: Types.ObjectId;

  // ============================================================
  // PERSONAL INFORMATION
  // ============================================================

  @Prop({
    type: Date,
    default: null,
  })
  dob?: Date;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  gender?: string;

  @Prop({
    type: String,
    default: 'Indian',
    trim: true,
  })
  nationality?: string;

  // ============================================================
  // PROFESSIONAL INFORMATION
  // ============================================================

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  occupation?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  occupationDetail?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  companyName?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  companyAddress?: string;

  // ============================================================
  // EMERGENCY CONTACT
  // ============================================================

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  emergencyContactName?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  emergencyRelationship?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  emergencyContactPhone?: string;

  // ============================================================
  // ADDRESS
  // ============================================================

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  address?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  city?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  state?: string;

  @Prop({
    type: String,
    default: '',
    trim: true,
  })
  pincode?: string;

  // ============================================================
  // PROFILE STATUS
  // ============================================================

  @Prop({
    type: Boolean,
    default: false,
  })
  profileCompleted?: boolean;
}

export const OwnerSchema =
  SchemaFactory.createForClass(Owner);
