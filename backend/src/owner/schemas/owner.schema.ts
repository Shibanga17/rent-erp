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
  // ==========================
  // USER RELATION
  // ==========================

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
    unique: true,
  })
  user: Types.ObjectId;
}

export const OwnerSchema =
  SchemaFactory.createForClass(Owner);