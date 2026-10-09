import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import {
  OwnerDoc,
  OwnerDocDocument,
} from './schemas/owner_doc.schema';

import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class OwnerDocsService {
  constructor(
    @InjectModel(OwnerDoc.name)
    private readonly ownerDocModel: Model<OwnerDocDocument>,

    private readonly cloudinaryService: CloudinaryService,
  ) {}

  // ============================================================
  // HELPERS
  // ============================================================

  private validateObjectId(value: string, fieldName: string) {
    if (!Types.ObjectId.isValid(value)) {
      throw new BadRequestException(`Invalid ${fieldName}.`);
    }
  }

  private validateFile(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded.');
    }

    if (!file.mimetype) {
      throw new BadRequestException('Invalid file.');
    }
  }

  // ============================================================
  // IDENTIFICATION DOCUMENT
  // ============================================================

  async uploadIdentification(
    userId: string,
    file: Express.Multer.File,
  ) {
    this.validateObjectId(userId, 'user ID');
    this.validateFile(file);

    const ownerObjectId = new Types.ObjectId(userId);

    // Find existing identification document
    const existing = await this.ownerDocModel.findOne({
      userId: ownerObjectId,
      type: 'IDENTIFICATION',
    });

    // Delete old Cloudinary file if it exists
    if (existing?.publicId) {
      try {
        await this.cloudinaryService.deleteFile(existing.publicId);
      } catch (error) {
        console.error(
          'Failed to delete old identification document from Cloudinary:',
          error,
        );
      }
    }

    // Upload new document
    const uploadResult =
      await this.cloudinaryService.uploadFile(
        file,
        `rent-erp/owner_docs/${userId}/identification`,
      );

    const documentData = {
      userId: ownerObjectId,

      type: 'IDENTIFICATION',

      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,

      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,

      verified: false,

      // IMPORTANT:
      // propertyId, propertyTitle, verifiedAt and verifiedBy
      // are intentionally omitted when they do not apply.
    };

    if (existing) {
      const updated = await this.ownerDocModel.findByIdAndUpdate(
        existing._id,
        documentData,
        {
          new: true,
          runValidators: true,
        },
      );

      return updated;
    }

    return this.ownerDocModel.create(documentData);
  }

  async findIdentification(userId: string) {
    this.validateObjectId(userId, 'user ID');

    return this.ownerDocModel
      .findOne({
        userId: new Types.ObjectId(userId),
        type: 'IDENTIFICATION',
      })
      .sort({ createdAt: -1 })
      .lean();
  }

  async deleteIdentification(
    userId: string,
    id: string,
  ) {
    this.validateObjectId(userId, 'user ID');
    this.validateObjectId(id, 'document ID');

    const document = await this.ownerDocModel.findOne({
      _id: new Types.ObjectId(id),
      userId: new Types.ObjectId(userId),
      type: 'IDENTIFICATION',
    });

    if (!document) {
      throw new NotFoundException(
        'Identification document not found.',
      );
    }

    // Delete from Cloudinary
    if (document.publicId) {
      try {
        await this.cloudinaryService.deleteFile(
          document.publicId,
        );
      } catch (error) {
        console.error(
          'Failed to delete identification document from Cloudinary:',
          error,
        );
      }
    }

    await this.ownerDocModel.deleteOne({
      _id: document._id,
    });

    return {
      success: true,
      message: 'Identification document deleted successfully.',
    };
  }

  // ============================================================
  // PROPERTY OWNERSHIP DOCUMENTS
  // ============================================================

  async uploadOwnershipDocument(
    userId: string,
    propertyId: string,
    file: Express.Multer.File,
  ) {
    this.validateObjectId(userId, 'user ID');
    this.validateObjectId(propertyId, 'property ID');
    this.validateFile(file);

    const ownerObjectId = new Types.ObjectId(userId);
    const propertyObjectId = new Types.ObjectId(propertyId);

    /*
     * We intentionally do NOT delete an existing ownership document.
     *
     * An owner can have multiple ownership documents for the
     * same property.
     */

    const uploadResult =
      await this.cloudinaryService.uploadFile(
        file,
        `rent-erp/owner_docs/${userId}/ownership/${propertyId}`,
      );

    const documentData = {
      userId: ownerObjectId,

      type: 'PROPERTY_OWNERSHIP',

      propertyId: propertyObjectId,

      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,

      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,

      verified: false,

      // propertyTitle is optional and can be added later
      // if your property lookup provides it.
    };

    return this.ownerDocModel.create(documentData);
  }

  async findOwnershipDocuments(userId: string) {
    this.validateObjectId(userId, 'user ID');

    return this.ownerDocModel
      .find({
        userId: new Types.ObjectId(userId),
        type: 'PROPERTY_OWNERSHIP',
      })
      .sort({ createdAt: -1 })
      .lean();
  }

  async deleteOwnershipDocument(
    userId: string,
    id: string,
  ) {
    this.validateObjectId(userId, 'user ID');
    this.validateObjectId(id, 'document ID');

    const document = await this.ownerDocModel.findOne({
      _id: new Types.ObjectId(id),
      userId: new Types.ObjectId(userId),
      type: 'PROPERTY_OWNERSHIP',
    });

    if (!document) {
      throw new NotFoundException(
        'Property ownership document not found.',
      );
    }

    // Delete from Cloudinary
    if (document.publicId) {
      try {
        await this.cloudinaryService.deleteFile(
          document.publicId,
        );
      } catch (error) {
        console.error(
          'Failed to delete ownership document from Cloudinary:',
          error,
        );
      }
    }

    await this.ownerDocModel.deleteOne({
      _id: document._id,
    });

    return {
      success: true,
      message:
        'Property ownership document deleted successfully.',
    };
  }

  // ============================================================
  // VERIFICATION
  // ============================================================

  async verifyDocument(
    documentId: string,
    verifiedBy: string,
  ) {
    this.validateObjectId(documentId, 'document ID');
    this.validateObjectId(verifiedBy, 'verifier ID');

    const document =
      await this.ownerDocModel.findByIdAndUpdate(
        new Types.ObjectId(documentId),
        {
          verified: true,
          verifiedAt: new Date(),
          verifiedBy: new Types.ObjectId(verifiedBy),
        },
        {
          new: true,
          runValidators: true,
        },
      );

    if (!document) {
      throw new NotFoundException(
        'Document not found.',
      );
    }

    return document;
  }

  async unverifyDocument(documentId: string) {
    this.validateObjectId(documentId, 'document ID');

    const document =
      await this.ownerDocModel.findByIdAndUpdate(
        new Types.ObjectId(documentId),
        {
          verified: false,

          // Remove these fields instead of assigning null.
          $unset: {
            verifiedAt: 1,
            verifiedBy: 1,
          },
        },
        {
          new: true,
          runValidators: true,
        },
      );

    if (!document) {
      throw new NotFoundException(
        'Document not found.',
      );
    }

    return document;
  }
}
