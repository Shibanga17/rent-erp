import { Injectable } from '@nestjs/common';
import { Cron, CronExpression  } from '@nestjs/schedule';

import { BillService } from './bill.service';

@Injectable()
export class BillScheduler {
  constructor(
    private readonly billService: BillService,
  ) {}


  
  @Cron(CronExpression.EVERY_MINUTE)
  async reconcileBills() {
    console.log(
      'Running monthly bill reconciliation...',
    );

    await this.billService.generateMonthlyBills();
  }
}