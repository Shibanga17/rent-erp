import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './auth/auth.module';
import { OwnerModule } from './owner/owner.module';
import { PropertiesModule } from './properties/properties.module';
import { TenantModule } from './tenant/tenant.module';
import { UsersModule } from './users/users.module';
//import { LeaseModule } from './lease/lease.module';
import { OwnerTenantModule } from './owner-tenant/owner-tenant.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { TenantDocsModule } from './tenant_docs/tenant_docs.module';
import { BillModule } from './bill/bill.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { OwnerDocsModule } from './owner_docs/owner_docs.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ScheduleModule.forRoot(),

    MongooseModule.forRoot(process.env.MONGO_URI!),

    AuthModule,
    OwnerModule,
    PropertiesModule,
    TenantModule,
    UsersModule,
    //LeaseModule,
    OwnerTenantModule,
    CloudinaryModule,
    TenantDocsModule,
    BillModule,
    MaintenanceModule,
    OwnerDocsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}