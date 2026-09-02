import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CloudinaryModule } from '../cloudinary/cloudinary.module';

import {
  TenantDoc,
  TenantDocSchema,
} from './schemas/tenant_doc.schema';

import {
  Tenant,
  TenantSchema,
} from '../tenant/schemas/tenant.schema';

import {
  User,
  UserSchema,
} from '../users/schemas/user.schema';

import { TenantDocsController } from './tenant_docs.controller';
import { TenantDocsService } from './tenant_docs.service';

@Module({
  imports: [

    CloudinaryModule,

    MongooseModule.forFeature([

      {
        name: TenantDoc.name,
        schema: TenantDocSchema,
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

    TenantDocsController,

  ],

  providers: [

    TenantDocsService,

  ],

  exports: [

    TenantDocsService,

  ],

})
export class TenantDocsModule {}