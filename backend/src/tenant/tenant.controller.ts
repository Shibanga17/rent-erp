import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
  Post,
  Param, // <--- Added Param here!
} from '@nestjs/common';

import { Request } from 'express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { TenantService } from './tenant.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('tenants')
export class TenantController {
  constructor(
    private readonly tenantService: TenantService,
  ) {}

  // ============================================================
  // TENANT DASHBOARD
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get()
  async getDashboard(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.tenantService.getDashboard(
      req.user.userId,
    );
  }

  // ============================================================
  // TENANT LEASE
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('lease')
  async getLease(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.tenantService.getLease(
      req.user.userId,
    );
  }

  // ============================================================
  // GENERATE UNIQUE TENANT ID
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post('generate-id')
  async generateTenantId(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.tenantService.generateTenantId(
      req.user.userId,
    );
  }

  // ============================================================
  // TENANT PROFILE
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.tenantService.getProfile(
      req.user.userId,
    );
  }

  // ============================================================
  // NEW: SEARCH TENANT ACCOUNT FOR ONBOARDING
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('search/:tenantId')
  async searchTenant(@Param('tenantId') tenantId: string) {
    return this.tenantService.searchByTenantId(tenantId);
  }

  // ============================================================
  // NEW: ASSIGN LEASE TO TENANT (INVITE-FIRST WORKFLOW)
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post('assign-lease')
  async createLease(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Body()
    body: any,
  ) {
    return this.tenantService.assignLease(
      req.user.userId,
      body,
    );
  }

  // ============================================================
  // UPDATE TENANT PROFILE
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  async updateProfile(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Body()
    dto: UpdateProfileDto,
  ) {
    return this.tenantService.updateProfile(
      req.user.userId,
      dto,
    );
  }

} // <-- The class now perfectly wraps all methods!