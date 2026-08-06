import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OwnerTenantController } from './owner-tenant.controller';
import { OwnerTenantService } from './owner-tenant.service';
import { Tenant, TenantSchema } from '../tenant/schemas/tenant.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Tenant.name, schema: TenantSchema }]),
  ],
  controllers: [OwnerTenantController],
  providers: [OwnerTenantService],
})
export class OwnerTenantModule {}