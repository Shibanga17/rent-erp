import {
  Controller,
  Get,
  Patch,
  Body,
  Req,
  UseGuards,
  UnauthorizedException,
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
  // GET PROFILE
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
  // UPDATE PROFILE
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
  // AUTH USER ID
  // ============================================================

  private getUserId(
    req: Request,
  ): string {
    const authUser =
      req.user as any;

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

  @Get('profile')
  async getProfile(
    @Req() req: Request,
  ) {
    return this.ownerService.getProfile(
      this.getUserId(req),
    );
  }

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
  // GET MONTHLY FINANCIAL LEDGER (ADDED)
  // ============================================================
  @Get('ledger')
  async getLedger(
    @Req() req: Request,
  ) {
    return this.ownerService.getMonthlyLedger(
      this.getUserId(req),
    );
  }
}