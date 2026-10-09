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
  // ============================================================
  // USER RELATION
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
  })
  userId: Types.ObjectId;

  // ============================================================
  // DOCUMENT TYPE
  // ============================================================

  @Prop({
    required: true,
    enum: [
      'IDENTIFICATION',
      'PROPERTY_OWNERSHIP',
    ],
    default: 'IDENTIFICATION',
  })
  type: string;

  // ============================================================
  // PROPERTY RELATION
  // ============================================================

  @Prop({
    type: Types.ObjectId,
    ref: 'Property',
    index: true,
  })
  propertyId?: Types.ObjectId;

  @Prop()
  propertyTitle?: string;

  // ============================================================
  // FILE INFORMATION
  // ============================================================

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

  // ============================================================
  // VERIFICATION
  // ============================================================

  @Prop({
    default: false,
  })
  verified: boolean;

  @Prop()
  verifiedAt?: Date;

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
  })
  verifiedBy?: Types.ObjectId;
}

export const OwnerDocSchema =
  SchemaFactory.createForClass(
    OwnerDoc,
  );

// ============================================================
// INDEXES
// ============================================================

/*
 * DO NOT add:
 *
 * OwnerDocSchema.index({ userId: 1 });
 *
 * because the partial unique index below already uses
 * { userId: 1 } and Mongoose reports it as a duplicate.
 */

// Ownership lookup.
OwnerDocSchema.index({
  userId: 1,
  propertyId: 1,
});

// One identification document per owner.
//
// IDENTIFICATION      -> maximum 1 per owner
// PROPERTY_OWNERSHIP  -> unlimited
OwnerDocSchema.index(
  { userId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      type: 'IDENTIFICATION',
    },
  },
);