import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
  Model,
  Types,
  isValidObjectId,
} from 'mongoose';

import {
  CloudinaryService,
} from '../cloudinary/cloudinary.service';

import {
  Tenant,
  TenantDocument,
} from '../tenant/schemas/tenant.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

import {
  TenantDoc,
  TenantDocDocument,
} from './schemas/tenant_doc.schema';

import {
  UploadTenantDocDto,
} from './dto/upload-tenant_doc.dto';

@Injectable()
export class TenantDocsService {
  constructor(
    @InjectModel(TenantDoc.name)
    private readonly tenantDocModel:
      Model<TenantDocDocument>,

    @InjectModel(Tenant.name)
    private readonly tenantModel:
      Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel:
      Model<UserDocument>,

    private readonly cloudinaryService:
      CloudinaryService,
  ) {}

  // =====================================================
  // RESOLVE TENANT
  // =====================================================

  private async resolveTenant(
    userId: string,
  ): Promise<TenantDocument | null> {
    if (!isValidObjectId(userId)) {
      return null;
    }

    const objectId =
      new Types.ObjectId(userId);

    // Primary relationship.
    let tenant =
      await this.tenantModel.findOne({
        user: objectId,
      });

    if (tenant) {
      return tenant;
    }

    // Legacy linking-code relationship.
    const user =
      await this.userModel
        .findById(objectId)
        .select('linkingCode');

    if (!user?.linkingCode) {
      return null;
    }

    tenant =
      await this.tenantModel.findOne({
        linkingCode:
          user.linkingCode,
      });

    if (
      tenant &&
      !tenant.user
    ) {
      tenant.user = objectId;

      await tenant.save();
    }

    return tenant;
  }

  // =====================================================
  // UPLOAD
  // =====================================================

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
      await this.resolveTenant(userId);

    /*
     * Uploading requires a tenant.
     */
    if (!tenant) {
      throw new NotFoundException(
        'Please link your tenant account before uploading documents.',
      );
    }

    // ---------------------------------------------------
    // Delete previous document of same type
    // ---------------------------------------------------

    const existing =
      await this.tenantDocModel.findOne({
        tenantId:
          tenant._id,

        type:
          dto.type,
      });

    if (existing) {
      await this.cloudinaryService.deleteFile(
        existing.publicId,
      );

      await existing.deleteOne();
    }

    // ---------------------------------------------------
    // Upload to Cloudinary
    // ---------------------------------------------------

    const uploaded =
      await this.cloudinaryService.uploadFile(
        file,

        `rent-erp/tenant_docs/${tenant._id}`,
      );

    // ---------------------------------------------------
    // Save metadata
    // ---------------------------------------------------

    const document =
      await this.tenantDocModel.create({
        tenantId:
          tenant._id,

        type:
          dto.type,

        originalName:
          file.originalname,

        mimeType:
          file.mimetype,

        size:
          file.size,

        url:
          uploaded.secure_url,

        publicId:
          uploaded.public_id,
      });

    return document;
  }

  // =====================================================
  // FIND ALL
  // =====================================================

  async findAll(
    userId: string,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    /*
     * No tenant = no documents.
     *
     * This is intentionally a successful
     * response with an empty array.
     */
    if (!tenant) {
      return [];
    }

    return this.tenantDocModel
      .find({
        tenantId:
          tenant._id,
      })
      .sort({
        createdAt: -1,
      });
  }

  // =====================================================
  // DELETE
  // =====================================================

  async delete(
    userId: string,
    id: string,
  ) {
    const tenant =
      await this.resolveTenant(userId);

    if (!tenant) {
      throw new NotFoundException(
        'Please link your tenant account first.',
      );
    }

    const document =
      await this.tenantDocModel.findOne({
        _id:
          id,

        tenantId:
          tenant._id,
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
}