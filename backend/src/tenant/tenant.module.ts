import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { TenantController } from './tenant.controller';
import { TenantService } from './tenant.service';

import {
  Tenant,
  TenantSchema,
} from './schemas/tenant.schema';

import {
  LinkRequest,
  LinkRequestSchema,
} from './schemas/link-request.schema';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema';

import {
  Property,
  PropertySchema,
} from '../properties/schemas/property.schema';

import {
  Lease,
  LeaseSchema,
} from '../lease/schemas/lease.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Tenant.name,
        schema: TenantSchema,
      },
      {
        name: LinkRequest.name,
        schema: LinkRequestSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: Property.name,
        schema: PropertySchema,
      },
      {
        name: Lease.name,
        schema: LeaseSchema,
      },
    ]),
  ],

  controllers: [
    TenantController,
  ],

  providers: [
    TenantService,
  ],

  exports: [
    TenantService,
  ],
})
export class TenantModule {}