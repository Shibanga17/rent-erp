import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model, Types } from 'mongoose';

import { CloudinaryService } from '../cloudinary/cloudinary.service';

import {
  Tenant,
  TenantDocument,
} from '../tenant/schemas/tenant.schema';

import {
  TenantDoc,
  TenantDocDocument,
} from './schemas/tenant_doc.schema';

import { UploadTenantDocDto } from './dto/upload-tenant_doc.dto';

@Injectable()
export class TenantDocsService {

  constructor(

    @InjectModel(TenantDoc.name)
    private readonly tenantDocModel:
      Model<TenantDocDocument>,

    @InjectModel(Tenant.name)
    private readonly tenantModel:
      Model<TenantDocument>,

    private readonly cloudinaryService:
      CloudinaryService,

  ) {}

  async upload(

    userId: string,

    file: Express.Multer.File,

    dto: UploadTenantDocDto,

  ) {

    if (!file) {

      throw new NotFoundException(
        'No file uploaded.',
      );

    }

const tenant =
  await this.tenantModel.findOne({
    user: new Types.ObjectId(userId),
  });

    if (!tenant) {

      throw new NotFoundException(
        'Tenant not found.',
      );

    }

    /*
    ------------------------------------------
    Delete previous document of same type
    so Aadhaar upload replaces old Aadhaar.
    ------------------------------------------
    */

    const existing =
      await this.tenantDocModel.findOne({

        tenantId: tenant._id,

        type: dto.type,

      });

    if (existing) {

      await this.cloudinaryService.deleteFile(
        existing.publicId,
      );

      await existing.deleteOne();

    }

    /*
    ------------------------------------------
    Upload to Cloudinary
    ------------------------------------------
    */

    const uploaded =
      await this.cloudinaryService.uploadFile(

        file,

        `rent-erp/tenant_docs/${tenant._id}`,

      );

    /*
    ------------------------------------------
    Save metadata
    ------------------------------------------
    */

    const document =
      await this.tenantDocModel.create({

        tenantId: tenant._id,

        type: dto.type,

        originalName: file.originalname,

        mimeType: file.mimetype,

        size: file.size,

        url: uploaded.secure_url,

        publicId: uploaded.public_id,

      });

    return document;

  }

  async findAll(
    userId: string,
  ) {


    
const tenant =
  await this.tenantModel.findOne({
    user: new Types.ObjectId(userId),
  });

    if (!tenant) {

      throw new NotFoundException(
        'Tenant not found.',
      );

    }

    return this.tenantDocModel

      .find({
        tenantId: tenant._id,
      })

      .sort({
        createdAt: -1,
      });

  }

  async delete(

    userId: string,

    id: string,

  ) {

const tenant =
  await this.tenantModel.findOne({
    user: new Types.ObjectId(userId),
  });

    if (!tenant) {

      throw new NotFoundException(
        'Tenant not found.',
      );

    }

    const document =
      await this.tenantDocModel.findOne({

        _id: id,

        tenantId: tenant._id,

      });

    if (!document) {

      throw new NotFoundException(
        'Document not found.',
      );

    }

    await this.cloudinaryService.deleteFile(
      document.publicId,
    );

    await document.deleteOne();

    return {
      message:
        'Document deleted successfully.',
    };

  }

  /*
  ------------------------------------------

  Future

  verifyDocument()

  rejectDocument()

  ownerDocuments()

  adminDocuments()

  ------------------------------------------
  */

}