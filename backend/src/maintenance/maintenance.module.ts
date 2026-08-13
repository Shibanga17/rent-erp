import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';

import {
  Maintenance,
  MaintenanceSchema,
} from './schemas/maintenance.schema';

import {
  MaintenanceController,
} from './maintenance.controller';

import {
  MaintenanceService,
} from './maintenance.service';

import {
  Tenant,
  TenantSchema,
} from '../tenant/schemas/tenant.schema';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Maintenance.name,
        schema: MaintenanceSchema,
      },
      {
        name: Tenant.name,
        schema: TenantSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),
  ],

  controllers: [
    MaintenanceController,
  ],

  providers: [
    MaintenanceService,
  ],
})
export class MaintenanceModule {}