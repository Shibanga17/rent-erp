import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export enum UserRole {
  OWNER = 'OWNER',
  TENANT = 'TENANT',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  DEACTIVATED = 'DEACTIVATED',
}

@Schema({
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
})
export class User {
  @Prop({
    required: true,
    trim: true,
  })
  name: string;

  @Prop({
    required: true,
    unique: true,
    trim: true,
  })
  phone: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({
    required: true,
  })
  password: string;

  @Prop({
    enum: UserRole,
    required: true,
  })
  role: UserRole;

  @Prop({
    default: '',
  })
  profilePicture: string;

  @Prop({
    default: false,
  })
  emailVerified: boolean;

  @Prop({
    default: false,
  })
  phoneVerified: boolean;

    @Prop({
    default: false,
    })
    profileCompleted: boolean;

  @Prop({
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  userStatus: UserStatus;

  @Prop({
  default: null,
})
linkingCode?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);