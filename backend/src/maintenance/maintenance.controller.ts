import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';

import type { Request } from 'express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { CreateMaintenanceDto } from './dto/create-maintenance.dto';
import { MaintenanceService } from './maintenance.service';

@Controller('maintenance')
@UseGuards(JwtAuthGuard)
export class MaintenanceController {
  constructor(
    private readonly maintenanceService: MaintenanceService,
  ) {}

  private getUserId(req: Request): string {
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

  @Post()
  async create(
    @Req() req: Request,
    @Body() dto: CreateMaintenanceDto,
  ) {
    const userId = this.getUserId(req);

    return this.maintenanceService.create(
      userId,
      dto,
    );
  }

  @Get('tenant')
  async getTenantRequests(
    @Req() req: Request,
  ) {
    const userId = this.getUserId(req);

    return this.maintenanceService.getTenantRequests(
      userId,
    );
  }

  @Get('owner')
  async getOwnerRequests(
    @Req() req: Request,
  ) {
    const userId = this.getUserId(req);

    return this.maintenanceService.getOwnerRequests(
      userId,
    );
  }
}