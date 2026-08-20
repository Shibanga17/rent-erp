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

export type OwnerDocDocument =
  HydratedDocument<OwnerDoc>;

@Schema({
  timestamps: true,
})
export class OwnerDoc {

  // ==========================
  // USER RELATION
  // ==========================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    unique: true,
  })
  userId: Types.ObjectId;

  // ==========================
  // IDENTIFICATION
  // ==========================

  @Prop({
    default: 'AADHAAR',
  })
  type: string;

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

  // ==========================
  // VERIFICATION
  // ==========================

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
    ref: User.name,
    default: null,
  })
  verifiedBy?: Types.ObjectId;
}

export const OwnerDocSchema =
  SchemaFactory.createForClass(OwnerDoc);