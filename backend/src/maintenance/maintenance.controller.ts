import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';

import type { Request } from 'express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { CreateMaintenanceDto } from './dto/create-maintenance.dto';

import {
  MaintenancePriority,
  MaintenanceStatus,
} from './schemas/maintenance.schema';

import { MaintenanceService } from './maintenance.service';

@Controller('maintenance')
@UseGuards(JwtAuthGuard)
export class MaintenanceController {
  constructor(
    private readonly maintenanceService: MaintenanceService,
  ) {}

  // =====================================================
  // GET AUTHENTICATED USER ID
  // =====================================================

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

  // =====================================================
  // CREATE MAINTENANCE REQUEST
  // =====================================================

  @Post()
  async create(
    @Req() req: Request,
    @Body() dto: CreateMaintenanceDto,
  ) {
    return this.maintenanceService.create(
      this.getUserId(req),
      dto,
    );
  }

  // =====================================================
  // TENANT REQUESTS
  // =====================================================

  @Get('tenant')
  async getTenantRequests(
    @Req() req: Request,
  ) {
    return this.maintenanceService.getTenantRequests(
      this.getUserId(req),
    );
  }

  // =====================================================
  // OWNER REQUESTS
  // =====================================================

  @Get('owner')
  async getOwnerRequests(
    @Req() req: Request,
  ) {
    return this.maintenanceService.getOwnerRequests(
      this.getUserId(req),
    );
  }

  // =====================================================
  // UPDATE MAINTENANCE REQUEST
  // OWNER ONLY
  // =====================================================

  @Patch(':id')
  async update(
    @Req() req: Request,
    @Param('id') id: string,
    @Body()
    body: {
      status?: MaintenanceStatus;
      priority?: MaintenancePriority;
      ownerNote?: string;
    },
  ) {
    return this.maintenanceService.update(
      this.getUserId(req),
      id,
      body,
    );
  }

  // =====================================================
  // DELETE MAINTENANCE REQUEST
  // =====================================================

  @Delete(':id')
  async delete(
    @Req() req: Request,
    @Param('id') id: string,
  ) {
    return this.maintenanceService.delete(
      this.getUserId(req),
      id,
    );
  }
}