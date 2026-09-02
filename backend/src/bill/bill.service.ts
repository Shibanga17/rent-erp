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

  private async generateBillsForTenant(
    tenant: TenantDocument,
  ) {
    const now =
      new Date();

    const month =
      now.toLocaleString(
        'default',
        {
          month: 'long',
        },
      );

    const year =
      now.getFullYear();

    const dueDate =
      new Date(
        year,
        now.getMonth(),
        5,
      );

    const prefix =
      `${month} ${year}`;

    let generated = 0;
    let skipped = 0;

    const createBill =
      async (
        type: BillType,
        description: string,
        amount: number,
      ) => {
        const exists =
          await this.billModel.findOne({
            tenantId:
              tenant._id,

            type,

            billingMonth:
              now.getMonth() + 1,

            billingYear:
              now.getFullYear(),
          });

        if (exists) {
          skipped++;
          return;
        }

        await this.billModel.create({
          tenantId:
            tenant._id,

          ownerId:
            tenant.ownerId,

          propertyId:
            tenant.propertyId,

          type,

          description,

          amount,

          billingMonth:
            now.getMonth() + 1,

          billingYear:
            now.getFullYear(),

          dueDate,

          paidAmount: 0,

          lateFee: 0,

          status:
            BillStatus.PENDING,
        });

        generated++;
      };

    // Rent
    await createBill(
      BillType.RENT,

      `${prefix} Rent`,

      tenant.monthlyRent,
    );

    // Water
    if (
      tenant.utilities
        ?.waterCharge
    ) {
      await createBill(
        BillType.WATER,

        `${prefix} Water`,

        tenant.utilities
          .waterCharge,
      );
    }

    // Parking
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

    // Electricity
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
}