import {
  Controller,
  Get,
  Patch,
  Body,
  Req,
  UseGuards,
  UnauthorizedException,
  Query,
  Param,
} from '@nestjs/common';

import type { Request } from 'express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OwnerService } from './owner.service';

@Controller('owners')
@UseGuards(JwtAuthGuard)
export class OwnerController {
  constructor(
    private readonly ownerService: OwnerService,
  ) {}

  // ============================================================
  // GET OWNER PROFILE
  // ============================================================

  @Get('profile')
  async getProfile(
    @Req() req: Request,
  ) {
    return this.ownerService.getProfile(
      this.getUserId(req),
    );
  }

  // ============================================================
  // UPDATE OWNER PROFILE
  // ============================================================

  @Patch('profile')
  async updateProfile(
    @Req() req: Request,
    @Body() body: any,
  ) {
    return this.ownerService.updateProfile(
      this.getUserId(req),
      body,
    );
  }

  // ============================================================
  // GET MONTHLY FINANCIAL LEDGER
  //
  // Example:
  // /owners/ledger?month=11&year=2026
  // ============================================================

  @Get('ledger')
  async getLedger(
    @Req() req: Request,
    @Query('month') month?: string,
    @Query('year') year?: string,
  ) {
    return this.ownerService.getMonthlyLedger(
      this.getUserId(req),
      month ? Number(month) : undefined,
      year ? Number(year) : undefined,
    );
  }

  // ============================================================
  // GET INDIVIDUAL TENANT BILL HISTORY
  //
  // Example:
  // /owners/ledger/671...
  // ============================================================

  @Get('ledger/:tenantId')
  async getTenantLedger(
    @Req() req: Request,
    @Param('tenantId') tenantId: string,
  ) {
    return this.ownerService.getTenantLedger(
      this.getUserId(req),
      tenantId,
    );
  }

  // ============================================================
  // AUTH USER ID
  // ============================================================

  private getUserId(
    req: Request,
  ): string {
    const authUser = req.user as any;

    const userId =
      authUser?._id?.toString() ??
      authUser?.sub ??
      authUser?.userId ??
      authUser?.id;

    if (!userId) {
      throw new UnauthorizedException(
        'Unable to identify authenticated user.',
      );
    }

    return userId;
  }
}