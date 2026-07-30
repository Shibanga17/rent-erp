import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { LeaseController } from './lease.controller';
import { LeaseService } from './lease.service';
import { Lease, LeaseSchema } from './schemas/lease.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Lease.name,
        schema: LeaseSchema,
      },
    ]),
  ],
  controllers: [LeaseController],
  providers: [LeaseService],
  exports: [LeaseService],
})
export class LeaseModule {}