import {
  Injectable,
  Logger,
} from '@nestjs/common';

import { Cron } from '@nestjs/schedule';

import { BillService } from './bill.service';

@Injectable()
export class BillScheduler {
  private readonly logger =
    new Logger(BillScheduler.name);

  constructor(
    private readonly billService: BillService,
  ) {}

  // =====================================================
  // AUTOMATIC BILL GENERATION
  //
  // Runs:
  // - 1st of every month
  // - 15th of every month
  //
  // Time:
  // 12:00 AM IST
  //
  // Automatically generates:
  // - Rent
  // - Water
  // - Parking
  // - Other fixed bills
  //
  // Electricity is NEVER generated here.
  // =====================================================

  @Cron(
    '0 0 0 1,15 * *',
    {
      timeZone: 'Asia/Kolkata',
      waitForCompletion: true,
    },
  )
  async reconcileBills() {
    this.logger.log(
      'Running scheduled rent and fixed-charge billing...',
    );

    try {
      const result =
        await this.billService.generateMonthlyBills();

      this.logger.log(
        `Billing completed. Generated: ${result.generated}, skipped: ${result.skipped}`,
      );
    } catch (error) {
      this.logger.error(
        'Scheduled billing failed.',
        error instanceof Error
          ? error.stack
          : String(error),
      );
    }
  }
}