import {
  Module,
} from '@nestjs/common';

import {
  MongooseModule,
} from '@nestjs/mongoose';

// =====================================================
// BILL
// =====================================================

import {
  Bill,
  BillSchema,
} from './schemas/bill.schema';

// =====================================================
// CONTROLLER / SERVICE
// =====================================================

import {
  BillController,
} from './bill.controller';

import {
  BillService,
} from './bill.service';

// =====================================================
// TENANT
// =====================================================

import {
  Tenant,
  TenantSchema,
} from '../tenant/schemas/tenant.schema';

// =====================================================
// USER
// =====================================================

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema';

// =====================================================
// OWNER
// =====================================================

import {
  Owner,
  OwnerSchema,
} from '../owner/schemas/owner.schema';

// =====================================================
// SCHEDULER
// =====================================================

import {
  BillScheduler,
} from './bill.scheduler';

@Module({
  imports: [
    MongooseModule.forFeature([
      // -------------------------------------------------
      // BILL
      // -------------------------------------------------

      {
        name: Bill.name,
        schema: BillSchema,
      },

      // -------------------------------------------------
      // TENANT
      // -------------------------------------------------

      {
        name: Tenant.name,
        schema: TenantSchema,
      },

      // -------------------------------------------------
      // USER
      // -------------------------------------------------

      {
        name: User.name,
        schema: UserSchema,
      },

      // -------------------------------------------------
      // OWNER
      // -------------------------------------------------

      {
        name: Owner.name,
        schema: OwnerSchema,
      },
    ]),
  ],

  controllers: [
    BillController,
  ],

  providers: [
    BillService,
    BillScheduler,
  ],

  exports: [
    BillService,
  ],
})
export class BillModule {}