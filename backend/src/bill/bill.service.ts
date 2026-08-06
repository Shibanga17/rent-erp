import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model, Types } from 'mongoose';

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
    private readonly billModel: Model<BillDocument>,

    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,

    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async getTenantBills(userId: string) {
    const user = await this.userModel.findById(userId);

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    if (!user.linkingCode) {
      return [];
    }

    const tenant = await this.tenantModel.findOne({
      linkingCode: user.linkingCode,
    });

    if (!tenant) {
      return [];
    }

    return this.billModel
      .find({
        tenantId: tenant._id,
      })
      .sort({
        dueDate: -1,
      });
  }

async generateMonthlyBills() {
  const tenants =
    await this.tenantModel.find({
      status: 'Active',
    });

  let generated = 0;
  let skipped = 0;

  for (const tenant of tenants) {
    const bills =
      await this.generateBillsForTenant(
        tenant,
      );

    generated += bills.generated;
    skipped += bills.skipped;
  }

  return {
    generated,
    skipped,
  };
}

private async generateBillsForTenant(
  tenant: TenantDocument,
) {
  const now = new Date();

  const month = now.toLocaleString(
    'default',
    {
      month: 'long',
    },
  );

  const year = now.getFullYear();

  const dueDate = new Date(
    year,
    now.getMonth(),
    5,
  );

  const prefix =
    `${month} ${year}`;

  let generated = 0;
  let skipped = 0;

  const createBill = async (
    type: BillType,
    description: string,
    amount: number,
  ) => {

    const exists =
      await this.billModel.findOne({
        tenantId: tenant._id,
        description,
      });

    if (exists) {
      skipped++;
      return;
    }

    await this.billModel.create({
      tenantId: tenant._id,
      ownerId: tenant.ownerId,
      propertyId: tenant.propertyId,

      type,

      description,

      amount,

      dueDate,

      status:
        BillStatus.PENDING,
    });

    generated++;
  };

  await createBill(
    BillType.RENT,
    `${prefix} Rent`,
    tenant.monthlyRent,
  );

  if (tenant.utilities?.waterCharge) {
    await createBill(
      BillType.WATER,
      `${prefix} Water`,
      tenant.utilities.waterCharge,
    );
  }

  if (
    tenant.utilities
      ?.parkingCharge
  ) {
    await createBill(
      BillType.PARKING,
      `${prefix} Parking`,
      tenant.utilities
        .parkingCharge,
    );
  }

  if (
    tenant.utilities
      ?.fixedElectricity
  ) {
    await createBill(
      BillType.ELECTRICITY,
      `${prefix} Electricity`,
      tenant.utilities
        .fixedElectricity,
    );
  }

  return {
    generated,
    skipped,
  };
}

  private async createIfNotExists({
    tenant,
    type,
    description,
    amount,
    dueDate,
  }: {
    tenant: TenantDocument;

    type: BillType;

    description: string;

    amount: number;

    dueDate: Date;
  }) {
    const existing =
      await this.billModel.findOne({
        tenantId: tenant._id,
        description,
      });

    if (existing) {
      return existing;
    }

    return this.billModel.create({
      tenantId: tenant._id,

      ownerId: tenant.ownerId,

      propertyId:
        tenant.propertyId,

      type,

      description,

      amount,

      dueDate,

      status:
        BillStatus.PENDING,
    });
  }
}