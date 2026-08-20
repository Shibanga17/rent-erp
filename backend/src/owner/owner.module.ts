import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  Owner,
  OwnerSchema,
} from './schemas/owner.schema';

import {
  OwnerController,
} from './owner.controller';

import {
  OwnerService,
} from './owner.service';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Owner.name,
        schema: OwnerSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),
  ],

  controllers: [
    OwnerController,
  ],

  providers: [
    OwnerService,
  ],

  exports: [
    OwnerService,
  ],
})
export class OwnerModule {}
