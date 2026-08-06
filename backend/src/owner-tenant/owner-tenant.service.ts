import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import PDFDocument = require('pdfkit');
import { Tenant, TenantDocument } from '../tenant/schemas/tenant.schema';
import { CreateOwnerTenantDto } from './dto/create-owner-tenant.dto';

@Injectable()
export class OwnerTenantService {
  constructor(
    @InjectModel(Tenant.name) private readonly tenantModel: Model<TenantDocument>,
  ) {}

  private generateLinkingCode(): string {
    const randomChars = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `RENT-${randomChars}`; 
  }

  async createTenant(ownerId: string, tenantData: CreateOwnerTenantDto): Promise<Tenant> {
    const newLinkingCode = this.generateLinkingCode();

    const createdTenant = new this.tenantModel({
      ...tenantData,
      ownerId: new Types.ObjectId(ownerId),
      status: 'Active',
      linkingCode: newLinkingCode,
    });
    return createdTenant.save();
  }

  async findAllByOwner(ownerId: string): Promise<Tenant[]> {
    return this.tenantModel
      .find({ ownerId: new Types.ObjectId(ownerId) })
      .populate('propertyId', 'title city')
      .sort({ createdAt: -1 })
      .exec();
  }

  async generateLeasePdf(tenantId: string): Promise<any> {
    const tenant = await this.tenantModel.findById(tenantId).populate('propertyId').exec();
    
    if (!tenant) {
      throw new Error('Tenant not found');
    }

    const doc = new PDFDocument({ margin: 50 });

    doc.fontSize(22).text('OFFICIAL LEASE AGREEMENT', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(12).text(`Tenant Name: ${tenant.firstName} ${tenant.lastName}`);
    doc.text(`Email: ${tenant.email}`);
    doc.text(`Phone: ${tenant.phone}`);
    doc.text(`Room Number: ${tenant.roomNumber || 'N/A'}`);
    doc.text(`Monthly Rent: ₹${tenant.monthlyRent}`);
    doc.text(`Security Deposit Paid: ₹${tenant.securityDepositPaid}`);
    doc.text(`Move-In Date: ${tenant.moveInDate}`);
    doc.text(`Lease End Date: ${tenant.leaseEndDate}`);
    doc.moveDown();
    
    doc.fontSize(14).text(`Tenant App Linking Code: ${tenant.linkingCode}`, { underline: true });
    
    doc.moveDown(3);
    doc.fontSize(10).text('This is a computer-generated official document managed via your platform dashboard.', { align: 'center' });

    return doc;
  }

  async getTenantByLinkingCode(code: string): Promise<Tenant> {
  const tenant = await this.tenantModel
    .findOne({ linkingCode: code })
    .populate('propertyId')
    .exec();

  if (!tenant) {
    throw new Error('Invalid linking code');
  }

  return tenant;
}
}