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
  Bill,
  BillDocument,
  BillStatus,
  BillType,
} from './schemas/bill.schema';

import {
  Tenant,
  TenantDocument,
} from '../tenant/schemas/tenant.schema';

import {
  User,
  UserDocument,
} from '../users/schemas/user.schema';

@Injectable()
export class BillService {
  constructor(
    @InjectModel(Bill.name)
    private readonly billModel:
      Model<BillDocument>,

    @InjectModel(Tenant.name)
    private readonly tenantModel:
      Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel:
      Model<UserDocument>,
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

    // Legacy relationship.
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
  // TENANT BILLS
  // =====================================================

  async getTenantBills(
    userId: string,
  ) {
    const user =
      await this.userModel.findById(
        userId,
      );

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    const tenant =
      await this.resolveTenant(userId);

    /*
     * No linked tenant is a valid state.
     *
     * The frontend receives an empty list
     * instead of a 404.
     */
    if (!tenant) {
      return [];
    }

    return this.billModel
      .find({
        tenantId:
          tenant._id,
      })
      .sort({
        dueDate: -1,
      });
  }

  // =====================================================
  // GENERATE MONTHLY BILLS
  // =====================================================

  async generateMonthlyBills() {
    const tenants =
      await this.tenantModel.find({
        status: 'Active',
      });

    let generated = 0;
    let skipped = 0;

    for (
      const tenant of tenants
    ) {
      const bills =
        await this.generateBillsForTenant(
          tenant,
        );

      generated +=
        bills.generated;

      skipped +=
        bills.skipped;
    }

    return {
      generated,
      skipped,
    };
  }
// =====================================================
  // GENERATE BILLS FOR TENANT
  // =====================================================

  private async generateBillsForTenant(tenant: TenantDocument) {
    const now = new Date();
    const month = now.toLocaleString('default', { month: 'long' });
    const prefix = `${month} ${now.getFullYear()}`;

    let generated = 0;
    let skipped = 0;

    const createBill = async (type: BillType, description: string, amount: number) => {
      if (!amount || amount <= 0) return;

      const exists = await this.billModel.findOne({
        tenantId: tenant._id,
        type,
        billingMonth: now.getMonth() + 1,
        billingYear: now.getFullYear(),
        description // Add description to the check so multiple 'OTHER' bills don't overwrite each other
      });

      if (exists) {
        skipped++;
        return;
      }

      await this.billModel.create({
        tenantId: tenant._id,
        ownerId: tenant.ownerId || (tenant as any).owner,
        propertyId: tenant.propertyId || (tenant as any).property,
        type,
        description,
        amount,
        billingMonth: now.getMonth() + 1,
        billingYear: now.getFullYear(),
        dueDate: new Date(now.getFullYear(), now.getMonth(), 5),
        paidAmount: 0,
        lateFee: 0,
        status: BillStatus.PENDING,
      });
      generated++;
    };

    // 1. Process Rent
    const rentAmount = tenant.monthlyRent || (tenant as any).rent || 0;
    if (rentAmount > 0) {
      await createBill(BillType.RENT, `${prefix} Rent`, rentAmount);
    }

    // 2. Process Utilities based on Exact Database Shape
    const utils: any = tenant.utilities || {};
    
    for (const key of Object.keys(utils)) {
      const utility = utils[key];
      
      // Only auto-generate if the tenant pays and it's a fixed monthly fee
      if (
        utility &&
        utility.responsibility === 'TENANT' &&
        utility.billingType === 'FIXED' &&
        utility.amount > 0
      ) {
        const name = utility.name || key;
        const upperName = name.toUpperCase();
        
        let billType: BillType = BillType.OTHER;
        if (upperName.includes('WATER')) billType = BillType.WATER;
        else if (upperName.includes('PARKING')) billType = BillType.PARKING;
        else if (upperName.includes('ELECTRICITY') || upperName.includes('POWER')) billType = BillType.ELECTRICITY;
        
        await createBill(billType, `${prefix} ${name}`, Number(utility.amount));
      }
    }

    return { generated, skipped };
  }
  // =====================================================
  // SUBMIT PAYMENT (TENANT)
  // =====================================================

  async submitPayment(billId: string, utrNumber: string) {
    if (!isValidObjectId(billId)) {
      throw new NotFoundException('Invalid bill ID');
    }

    const bill = await this.billModel.findById(billId);

    if (!bill) {
      throw new NotFoundException('Bill not found');
    }

    // Cast to 'any' just in case 'PENDING_APPROVAL' isn't explicitly in your friend's BillStatus enum yet
    bill.status = 'PENDING_APPROVAL' as any; 
    (bill as any).utrNumber = utrNumber;

    return bill.save();
  }

  // =====================================================
  // APPROVE PAYMENT (OWNER)
  // =====================================================

  async approvePayment(billId: string) {
    if (!isValidObjectId(billId)) {
      throw new NotFoundException('Invalid bill ID');
    }

    const bill = await this.billModel.findById(billId);

    if (!bill) {
      throw new NotFoundException('Bill not found');
    }

    bill.status = 'PAID' as any;
    bill.paidAmount = bill.amount + (bill.lateFee || 0);
    (bill as any).paidDate = new Date();

    return bill.save();
  }
}