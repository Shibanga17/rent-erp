import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  Owner,
  OwnerSchema,
} from './schemas/owner.schema';

import { OwnerService } from './owner.service';

import { OwnerController } from './owner.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Owner.name,
        schema: OwnerSchema,
      },
    ]),
  ],

  // ============================================================
  // PROPERTY OWNER DISPLAY - ADDED FOR PROPERTY DETAILS PAGE
  // ============================================================

  controllers: [
    OwnerController,
  ],

  // ============================================================
  // END PROPERTY OWNER DISPLAY
  // ============================================================

  providers: [
    OwnerService,
  ],

  exports: [
    OwnerService,
  ],
})
export class OwnerModule {}