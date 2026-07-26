import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { OwnerModule } from './owner/owner.module';
import { TenantModule } from './tenant/tenant.module';

import { DashboardModule } from './dashboard/dashboard.module';
import { PropertiesModule } from './properties/properties.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    

    MongooseModule.forRoot(
      process.env.MONGO_URI!,
    ),

    AuthModule,
    UsersModule,
    OwnerModule,
    TenantModule,
    
    DashboardModule,
    PropertiesModule,
  ],

  controllers: [
    AppController,
  ],

  providers: [
    AppService,
  ],
})
export class AppModule {}