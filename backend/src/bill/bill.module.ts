import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Bill, BillSchema } from './schemas/bill.schema';

import { BillController } from './bill.controller';
import { BillService } from './bill.service';

import { Tenant, TenantSchema } from '../tenant/schemas/tenant.schema';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema';

import { BillScheduler } from './bill.scheduler';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Bill.name,
        schema: BillSchema,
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
  controllers: [BillController],
  providers: [BillService, BillScheduler],
  exports: [BillService],
})
export class BillModule {}