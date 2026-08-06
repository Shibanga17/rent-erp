import {
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { BillService } from './bill.service';

@Controller('bills')
export class BillController {
  constructor(
    private readonly billService: BillService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getMyBills(@Req() req: any) {
    return this.billService.getTenantBills(
      req.user.userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('generate')
  generateBills() {
    return this.billService.generateMonthlyBills();
  }
}