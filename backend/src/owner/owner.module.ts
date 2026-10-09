import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { OwnerController } from './owner.controller';
import { OwnerService } from './owner.service';

import { Owner, OwnerSchema } from './schemas/owner.schema';
import { User, UserSchema } from '../users/schemas/user.schema';

// 1. ADD THESE TWO IMPORTS
import { Tenant, TenantSchema } from '../tenant/schemas/tenant.schema';
import { Bill, BillSchema } from '../bill/schemas/bill.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Owner.name, schema: OwnerSchema },
      { name: User.name, schema: UserSchema },
      // 2. ADD THESE TWO LINES SO THE SERVICE CAN USE THEM
      { name: Tenant.name, schema: TenantSchema },
      { name: Bill.name, schema: BillSchema },
    ]),
  ],
  controllers: [OwnerController],
  providers: [OwnerService],
  exports: [OwnerService],
})
export class OwnerModule {}