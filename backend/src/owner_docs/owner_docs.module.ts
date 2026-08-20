import {
  Module,
} from '@nestjs/common';

import {
  MongooseModule,
} from '@nestjs/mongoose';

import {
  CloudinaryModule,
} from '../cloudinary/cloudinary.module';

import {
  OwnerDoc,
  OwnerDocSchema,
} from './schemas/owner_doc.schema';

import {
  OwnerDocsController,
} from './owner_docs.controller';

import {
  OwnerDocsService,
} from './owner_docs.service';

@Module({
  imports: [
    CloudinaryModule,

    MongooseModule.forFeature([
      {
        name: OwnerDoc.name,
        schema: OwnerDocSchema,
      },
    ]),
  ],

  controllers: [
    OwnerDocsController,
  ],

  providers: [
    OwnerDocsService,
  ],

  exports: [
    OwnerDocsService,
  ],
})
export class OwnerDocsModule {}