import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  InjectModel,
} from '@nestjs/mongoose';

import {
  Model,
  Types,
} from 'mongoose';

import {
  CloudinaryService,
} from '../cloudinary/cloudinary.service';

import {
  OwnerDoc,
  OwnerDocDocument,
} from './schemas/owner_doc.schema';

@Injectable()
export class OwnerDocsService {
  constructor(
    @InjectModel(OwnerDoc.name)
    private readonly ownerDocModel:
      Model<OwnerDocDocument>,

    private readonly cloudinaryService:
      CloudinaryService,
  ) {}

  // ============================================================
  // UPLOAD / REPLACE IDENTIFICATION DOCUMENT
  // ============================================================

  async upload(
    userId: string,
    file: Express.Multer.File,
  ) {
    if (!file) {
      throw new NotFoundException(
        'No file uploaded.',
      );
    }

    const userObjectId =
      new Types.ObjectId(userId);

    // Find existing identification document
    const existing =
      await this.ownerDocModel.findOne({
        userId: userObjectId,
      });

    // Delete old Cloudinary file
    if (existing) {
      await this.cloudinaryService.deleteFile(
        existing.publicId,
      );

      await existing.deleteOne();
    }

    // Upload new file
    const uploaded =
      await this.cloudinaryService.uploadFile(
        file,
        `rent-erp/owner_docs/${userId}`,
      );

    // Save metadata
    const document =
      await this.ownerDocModel.create({
        userId: userObjectId,

        type: 'AADHAAR',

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

        verified: false,
      });

    return document;
  }

  // ============================================================
  // GET IDENTIFICATION DOCUMENT
  // ============================================================

async findOne(
  userId: string,
) {
  const document =
    await this.ownerDocModel.findOne({
      userId: new Types.ObjectId(userId),
    });

  return document ?? null;
}

  // ============================================================
  // DELETE
  // ============================================================

  async delete(
    userId: string,
    id: string,
  ) {
    const document =
      await this.ownerDocModel.findOne({
        _id: id,
        userId: new Types.ObjectId(userId),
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
        'Identification document deleted successfully.',
    };
  }
}