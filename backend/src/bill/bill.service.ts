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

import {
  Owner,
  OwnerDocument,
} from '../owner/schemas/owner.schema';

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

      @InjectModel(Owner.name)
private readonly ownerModel:
  Model<OwnerDocument>,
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



//helper for owner

private async getOwnerIds(
  userId: string,
): Promise<any[]> {
  const ids: any[] = [userId];

  if (Types.ObjectId.isValid(userId)) {
    ids.push(
      new Types.ObjectId(userId),
    );
  }

  const owner =
    await this.ownerModel.findOne({
      user: userId,
    });

  if (owner) {
    ids.push(owner._id);
    ids.push(
      owner._id.toString(),
    );
  }

  return ids;
}


//tenant owner validation

private async resolveOwnedTenant(
  userId: string,
  tenantId: string,
) {
  if (
    !isValidObjectId(tenantId)
  ) {
    throw new NotFoundException(
      'Invalid tenant ID.',
    );
  }

  const possibleIds =
    await this.getOwnerIds(userId);

  const tenant =
    await this.tenantModel.findOne({
      _id: new Types.ObjectId(
        tenantId,
      ),

      $or: [
        {
          ownerId: {
            $in: possibleIds,
          },
        },
        {
          owner: {
            $in: possibleIds,
          },
        },
        {
          createdBy: {
            $in: possibleIds,
          },
        },
      ],
    });

  if (!tenant) {
    throw new NotFoundException(
      'Tenant not found or does not belong to this owner.',
    );
  }

  return tenant;
}

//electricity rate resolver

// =====================================================
// ELECTRICITY RATE RESOLVER
// =====================================================

private getElectricityRate(
  tenant: TenantDocument,
): number {
  const utilities: any =
    (tenant as any).utilities || {};

  const values = Array.isArray(utilities)
    ? utilities
    : Object.entries(utilities).map(
        ([key, value]: [string, any]) => ({
          key,
          ...(value || {}),
        }),
      );

  const electricity =
    values.find((utility: any) => {
      const name = String(
        utility?.name ||
          utility?.key ||
          '',
      ).toLowerCase();

      return (
        name.includes('electricity') ||
        name.includes('electric') ||
        name.includes('power')
      );
    }) ??
    (utilities?.electricity
      ? {
          key: 'electricity',
          ...utilities.electricity,
        }
      : utilities?.electric
        ? {
            key: 'electric',
            ...utilities.electric,
          }
        : utilities?.power
          ? {
              key: 'power',
              ...utilities.power,
            }
          : null);

  /*
   * Electricity was configured in the tenant
   * link request using:
   *
   * amount: <rate per unit>
   *
   * Therefore amount MUST be accepted as a
   * valid electricity rate.
   */
  const rate =
    electricity?.ratePerUnit ??
    electricity?.unitRate ??
    electricity?.pricePerUnit ??
    electricity?.unitPrice ??
    electricity?.rate ??
    electricity?.amount ??
    (tenant as any).electricityRate;

  const parsedRate = Number(rate);

  if (
    !Number.isFinite(parsedRate) ||
    parsedRate < 0
  ) {
    throw new NotFoundException(
      'Electricity rate is not configured for this tenant.',
    );
  }

  return parsedRate;
}

async setElectricityUnits(
  userId: string,
  data: {
    tenantId: string;
    units: number;
    billingMonth?: number;
    billingYear?: number;
  },
) {
  const tenant =
    await this.resolveOwnedTenant(
      userId,
      data.tenantId,
    );

  const units =
    Number(data.units);

  if (
    !Number.isFinite(units) ||
    units < 0
  ) {
    throw new NotFoundException(
      'Invalid electricity units.',
    );
  }

  const now = new Date();

  const month =
    data.billingMonth ??
    now.getMonth() + 1;

  const year =
    data.billingYear ??
    now.getFullYear();

  const rate =
    this.getElectricityRate(
      tenant,
    );

  const amount =
    units * rate;

  let bill =
    await this.billModel.findOne({
      tenantId: tenant._id,
      type: BillType.ELECTRICITY,
      billingMonth: month,
      billingYear: year,
    });

  if (
    bill &&
    (
      bill.status === BillStatus.PAID ||
      Number(bill.paidAmount || 0) > 0
    )
  ) {
    throw new Error(
      'This electricity bill already has a payment recorded and cannot be changed.',
    );
  }

  const monthName =
    new Date(
      year,
      month - 1,
      1,
    ).toLocaleString(
      'en-IN',
      {
        month: 'long',
      },
    );

  if (!bill) {
    bill =
      await this.billModel.create({
        tenantId: tenant._id,

        ownerId:
          (tenant as any).ownerId ||
          (tenant as any).owner,

        propertyId:
          (tenant as any).propertyId ||
          (tenant as any).property,

        type:
          BillType.ELECTRICITY,

        description:
          `${monthName} ${year} Electricity`,

        amount,

        status:
          BillStatus.PENDING,

        dueDate:
          new Date(
            year,
            month - 1,
            5,
          ),

        billingMonth:
          month,

        billingYear:
          year,

        paidAmount: 0,

        lateFee: 0,

        unitsConsumed:
          units,

        ratePerUnit:
          rate,
      });
  } else {
    bill.amount = amount;

    bill.description =
      `${monthName} ${year} Electricity`;

    bill.unitsConsumed =
      units;

    bill.ratePerUnit =
      rate;

    bill.status =
      BillStatus.PENDING;

    await bill.save();
  }

  return {
    success: true,

    bill: {
      id: bill._id,

      tenantId:
        tenant._id,

      units,

      rate,

      amount,

      billingMonth: month,

      billingYear: year,
    },
  };
}

async setElectricityUnitsBulk(
  userId: string,
  data: {
    readings: {
      tenantId: string;
      units: number;
    }[];
    billingMonth?: number;
    billingYear?: number;
  },
) {
  const results: any[] = [];

  for (
    const reading of data.readings
  ) {
    try {
      const result =
        await this.setElectricityUnits(
          userId,
          {
            tenantId:
              reading.tenantId,

            units:
              reading.units,

            billingMonth:
              data.billingMonth,

            billingYear:
              data.billingYear,
          },
        );

      results.push({
        tenantId:
          reading.tenantId,

        success: true,

        result,
      });
    } catch (error) {
      results.push({
        tenantId:
          reading.tenantId,

        success: false,

        error:
          error instanceof Error
            ? error.message
            : 'Failed to update electricity.',
      });
    }
  }

  return {
    success: true,

    total:
      data.readings.length,

    successful:
      results.filter(
        (item) => item.success,
      ).length,

    failed:
      results.filter(
        (item) => !item.success,
      ).length,

    results,
  };
}

//get tenant ledger

// ============================================================
// INDIVIDUAL TENANT BILLING HISTORY
// ============================================================

async getTenantLedger(
  userId: string,
  tenantId: string,
) {
  if (!Types.ObjectId.isValid(tenantId)) {
    throw new NotFoundException(
      'Invalid tenant ID.',
    );
  }

  const owner =
    await this.ownerModel.findOne({
      user: userId,
    });

  const possibleOwnerIds: any[] = [
    userId,
  ];

  if (Types.ObjectId.isValid(userId)) {
    possibleOwnerIds.push(
      new Types.ObjectId(userId),
    );
  }

  if (owner) {
    possibleOwnerIds.push(owner._id);
    possibleOwnerIds.push(
      owner._id.toString(),
    );
  }

  const tenant =
    await this.tenantModel
      .findOne({
        _id: new Types.ObjectId(tenantId),

        $or: [
          {
            ownerId: {
              $in: possibleOwnerIds,
            },
          },
          {
            owner: {
              $in: possibleOwnerIds,
            },
          },
          {
            createdBy: {
              $in: possibleOwnerIds,
            },
          },
        ],
      })
      .populate('propertyId');

  if (!tenant) {
    throw new NotFoundException(
      'Tenant not found or does not belong to this owner.',
    );
  }

  const bills =
    await this.billModel
      .find({
        tenantId: tenant._id,
      })
      .sort({
        billingYear: -1,
        billingMonth: -1,
        dueDate: -1,
        createdAt: -1,
      });

  const fullName =
    `${tenant.firstName || ''} ${
      tenant.lastName || ''
    }`.trim() ||
    (tenant as any).name ||
    'Unknown Tenant';

  const property: any =
    (tenant as any).propertyId;

  const totalBilled = bills.reduce(
    (sum, bill) =>
      sum +
      Number(bill.amount || 0) +
      Number(bill.lateFee || 0),
    0,
  );

  const totalPaid = bills.reduce(
    (sum, bill) =>
      sum +
      Number(bill.paidAmount || 0),
    0,
  );

  const totalOutstanding =
    Math.max(
      0,
      totalBilled - totalPaid,
    );

  return {
    tenant: {
      _id: tenant._id,
      firstName: tenant.firstName,
      lastName: tenant.lastName,
      name: fullName,
      email: tenant.email,
      phone: tenant.phone,
      roomNumber: tenant.roomNumber,
      monthlyRent: tenant.monthlyRent,
      moveInDate: tenant.moveInDate,
      leaseEndDate: tenant.leaseEndDate,
      status: tenant.status,
      utilities:
        (tenant as any).utilities || {},
    },

    property: property
      ? {
          _id: property._id,
          title:
            property.title ||
            property.name ||
            'Property',
          address:
            property.address || '',
        }
      : null,

    summary: {
      totalBilled,
      totalPaid,
      totalOutstanding,
    },

    bills: bills.map(
      (bill: any) => ({
        _id: bill._id,

        type: bill.type,

        description:
          bill.description,

        amount:
          Number(bill.amount || 0),

        lateFee:
          Number(bill.lateFee || 0),

        totalAmount:
          Number(bill.amount || 0) +
          Number(bill.lateFee || 0),

        paidAmount:
          Number(bill.paidAmount || 0),

        outstanding:
          Math.max(
            0,
            Number(bill.amount || 0) +
              Number(bill.lateFee || 0) -
              Number(bill.paidAmount || 0),
          ),

        status:
          bill.status,

        dueDate:
          bill.dueDate,

        paidDate:
          bill.paidDate,

        billingMonth:
          bill.billingMonth,

        billingYear:
          bill.billingYear,

        unitsConsumed:
          bill.unitsConsumed,

        ratePerUnit:
          bill.ratePerUnit,

        previousReading:
          bill.previousReading,

        currentReading:
          bill.currentReading,

        utrNumber:
          bill.utrNumber,

        receiptUrl:
          bill.receiptUrl,
      }),
    ),
  };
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

  if (
    !utility ||
    utility.responsibility !== 'TENANT' ||
    utility.billingType !== 'FIXED' ||
    Number(utility.amount || 0) <= 0
  ) {
    continue;
  }

  const name =
    utility.name || key;

  const upperName =
    name.toUpperCase();

  // -------------------------------------------------------
  // ELECTRICITY IS EXCLUDED.
  //
  // Electricity is generated/updated only when units
  // are submitted through the electricity workflow.
  // -------------------------------------------------------

  if (
    upperName.includes('ELECTRICITY') ||
    upperName.includes('ELECTRIC') ||
    upperName.includes('POWER')
  ) {
    continue;
  }

  let billType: BillType =
    BillType.OTHER;

  if (
    upperName.includes('WATER')
  ) {
    billType = BillType.WATER;
  } else if (
    upperName.includes('PARKING')
  ) {
    billType = BillType.PARKING;
  }

  await createBill(
    billType,
    `${prefix} ${name}`,
    Number(utility.amount),
  );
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