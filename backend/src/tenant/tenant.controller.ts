import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
  Post,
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
  // OLD LINKING-CODE FLOW
  // ============================================================
  //
  // Kept temporarily for compatibility.
  //
  // We can remove this once the new:
  //
  // Tenant ID -> Owner Request -> Tenant Accept
  //
  // flow is fully implemented.
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post('link')
  async linkTenant(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Body()
    body: {
      linkingCode: string;
    },
  ) {
    return this.tenantService.linkTenant(
      req.user.userId,
      body.linkingCode,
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
}