import {
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  Param,
  Body,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BillService } from './bill.service';

@Controller('bills')
export class BillController {
  constructor(
    private readonly billService: BillService,
  ) {}

  // =====================================================
  // GET TENANT BILLS
  // =====================================================

  @UseGuards(JwtAuthGuard)
  @Get()
  getMyBills(@Req() req: any) {
    return this.billService.getTenantBills(
      req.user.userId,
    );
  }

  // =====================================================
  // GENERATE MONTHLY BILLS
  //
  // Manually generates:
  // - Rent
  // - Water
  // - Parking
  // - Other fixed charges
  //
  // Electricity is intentionally excluded.
  // =====================================================

  @UseGuards(JwtAuthGuard)
  @Post('generate')
  generateBills() {
    return this.billService.generateMonthlyBills();
  }

  // =====================================================
  // SET ELECTRICITY UNITS FOR ONE TENANT
  // =====================================================

  @UseGuards(JwtAuthGuard)
  @Post('electricity/units')
  setElectricityUnits(
    @Req() req: any,
    @Body()
    body: {
      tenantId: string;
      units: number;
      billingMonth?: number;
      billingYear?: number;
    },
  ) {
    return this.billService.setElectricityUnits(
      req.user.userId,
      body,
    );
  }

  // =====================================================
  // SET ELECTRICITY UNITS FOR MULTIPLE TENANTS
  // =====================================================

  @UseGuards(JwtAuthGuard)
  @Post('electricity/units/bulk')
  setElectricityUnitsBulk(
    @Req() req: any,
    @Body()
    body: {
      readings: {
        tenantId: string;
        units: number;
      }[];
      billingMonth?: number;
      billingYear?: number;
    },
  ) {
    return this.billService.setElectricityUnitsBulk(
      req.user.userId,
      body,
    );
  }

  // =====================================================
  // SUBMIT PAYMENT (TENANT)
  // =====================================================

  @UseGuards(JwtAuthGuard)
  @Post(':id/pay')
  submitPayment(
    @Param('id') billId: string,
    @Body('utrNumber') utrNumber: string,
  ) {
    return this.billService.submitPayment(
      billId,
      utrNumber,
    );
  }

  // =====================================================
  // APPROVE PAYMENT (OWNER)
  // =====================================================

  @UseGuards(JwtAuthGuard)
  @Post(':id/approve')
  approvePayment(
    @Param('id') billId: string,
  ) {
    return this.billService.approvePayment(
      billId,
    );
  }
}