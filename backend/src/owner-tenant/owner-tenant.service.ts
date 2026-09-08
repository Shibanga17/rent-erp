import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import PDFDocument = require('pdfkit');

import {
  Tenant,
  TenantDocument,
} from '../tenant/schemas/tenant.schema';

import { CreateOwnerTenantDto } from './dto/create-owner-tenant.dto';

@Injectable()
export class OwnerTenantService {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,
  ) {}

  private generateLinkingCode(): string {
    const randomChars = Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase();

    return `RENT-${randomChars}`;
  }

  // ============================================================
  // CREATE TENANT
  // ============================================================

  async createTenant(
    ownerId: string,
    tenantData: CreateOwnerTenantDto,
  ): Promise<Tenant> {
    const newLinkingCode =
      this.generateLinkingCode();

    const createdTenant =
      new this.tenantModel({
        ...tenantData,
        ownerId: new Types.ObjectId(ownerId),
        status: 'Active',
        linkingCode: newLinkingCode,
      });

    return createdTenant.save();
  }

  // ============================================================
  // GET ALL TENANTS FOR OWNER
  // ============================================================

  async findAllByOwner(
    ownerId: string,
  ): Promise<Tenant[]> {
    return this.tenantModel
      .find({
        ownerId: new Types.ObjectId(ownerId),
      })
      .populate(
        'propertyId',
        'title city',
      )
      .populate(
        'user',
        'name email phone',
      )
      .sort({
        createdAt: -1,
      })
      .exec();
  }

  // ============================================================
  // TERMINATE TENANT
  // ============================================================

  /**
   * Marks the tenant as terminated.
   *
   * The tenant document is preserved.
   */
  async terminateLease(
    ownerId: string,
    tenantId: string,
  ): Promise<Tenant> {
    if (!Types.ObjectId.isValid(tenantId)) {
      throw new NotFoundException(
        'Tenant not found',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        _id: new Types.ObjectId(tenantId),
        ownerId: new Types.ObjectId(ownerId),
      });

    if (!tenant) {
      throw new NotFoundException(
        'Tenant not found',
      );
    }

    if (tenant.status === 'Terminated') {
      return tenant;
    }

    tenant.status = 'Terminated';

    return tenant.save();
  }

  // ============================================================
  // CLEAR TENANT INFORMATION
  // ============================================================

  /**
   * Clears the tenant's CURRENT tenancy information.
   *
   * We intentionally preserve:
   * - tenant account
   * - tenantId
   * - personal information
   * - documents
   * - historical tenant record
   *
   * We clear:
   * - owner
   * - property
   * - room
   * - rent
   * - security deposit
   * - lease dates
   * - utilities
   * - old linking code
   *
   * The tenant becomes available for a fresh
   * owner/linking relationship.
   */
  async clearTenantInformation(
    ownerId: string,
    tenantId: string,
  ): Promise<Tenant> {
    if (!Types.ObjectId.isValid(tenantId)) {
      throw new NotFoundException(
        'Tenant not found',
      );
    }

    const tenant =
      await this.tenantModel.findOne({
        _id: new Types.ObjectId(tenantId),
        ownerId: new Types.ObjectId(ownerId),
      });

    if (!tenant) {
      throw new NotFoundException(
        'Tenant not found',
      );
    }

    await this.tenantModel.updateOne(
      {
        _id: tenant._id,
        ownerId: new Types.ObjectId(ownerId),
      },
      {
        $unset: {
          ownerId: 1,
          propertyId: 1,
          roomNumber: 1,
          moveInDate: 1,
          leaseEndDate: 1,
          monthlyRent: 1,
          securityDepositPaid: 1,
        },

        $set: {
          status: 'Inactive',
          linkingCode: '',
          utilities: {},
        },
      },
    );

    const clearedTenant =
      await this.tenantModel.findById(
        tenant._id,
      );

    if (!clearedTenant) {
      throw new NotFoundException(
        'Tenant not found',
      );
    }

    return clearedTenant;
  }

  // ============================================================
  // GENERATE LEASE PDF
  // ============================================================

  async generateLeasePdf(
    tenantId: string,
  ): Promise<any> {
    const tenant =
      await this.tenantModel
        .findById(tenantId)
        .populate('propertyId')
        .populate('user')
        .exec();

    if (!tenant) {
      throw new Error(
        'Tenant not found',
      );
    }

    const tenantName =
      (tenant as any).user?.name ||
      `${tenant.firstName || ''} ${
        tenant.lastName || ''
      }`.trim() ||
      'Unknown Tenant';

    const tenantEmail =
      (tenant as any).user?.email ||
      tenant.email ||
      'N/A';

    const tenantPhone =
      (tenant as any).user?.phone ||
      tenant.phone ||
      'N/A';

    const doc = new PDFDocument({
      margin: 50,
    });

    doc
      .fontSize(22)
      .text(
        'OFFICIAL LEASE AGREEMENT',
        {
          align: 'center',
        },
      );

    doc.moveDown();

    doc
      .fontSize(12)
      .text(
        `Tenant Name: ${tenantName}`,
      );

    doc.text(
      `Email: ${tenantEmail}`,
    );

    doc.text(
      `Phone: ${tenantPhone}`,
    );

    doc.text(
      `Room Number: ${
        tenant.roomNumber || 'N/A'
      }`,
    );

    doc.text(
      `Monthly Rent: ₹${
        tenant.monthlyRent ?? 'N/A'
      }`,
    );

    doc.text(
      `Security Deposit Paid: ₹${
        tenant.securityDepositPaid ??
        'N/A'
      }`,
    );

    doc.text(
      `Move-In Date: ${
        tenant.moveInDate || 'N/A'
      }`,
    );

    doc.text(
      `Lease End Date: ${
        tenant.leaseEndDate || 'N/A'
      }`,
    );

    doc.moveDown();

    doc
      .fontSize(14)
      .text(
        `Tenant App Linking Code: ${
          tenant.linkingCode || 'N/A'
        }`,
        {
          underline: true,
        },
      );

    doc.moveDown(3);

    doc
      .fontSize(10)
      .text(
        'This is a computer-generated official document managed via your platform dashboard.',
        {
          align: 'center',
        },
      );

    return doc;
  }

  // ============================================================
  // FIND TENANT BY LINKING CODE
  // ============================================================

  async getTenantByLinkingCode(
    code: string,
  ): Promise<Tenant> {
    const tenant =
      await this.tenantModel
        .findOne({
          linkingCode: code,
        })
        .populate('propertyId')
        .populate('user')
        .exec();

    if (!tenant) {
      throw new Error(
        'Invalid linking code',
      );
    }

    return tenant;
  }
}