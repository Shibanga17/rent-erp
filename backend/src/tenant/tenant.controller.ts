import {
  Body,
  Controller,
  Get,
  Patch,
  Req,
  UseGuards,
  Post,
  Param,
} from '@nestjs/common';

import { Request } from 'express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { TenantService } from './tenant.service';

import { UpdateProfileDto } from './dto/update-profile.dto';

import { CreateLinkRequestDto } from './dto/create-link-request.dto';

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
  // SEARCH TENANT ACCOUNT BY PHONE
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('search/:phone')
  async searchTenant(
    @Param('phone') phone: string,
  ) {
    return this.tenantService.searchByPhone(
      phone,
    );
  }

  // ============================================================
  // TENANT LINK REQUESTS
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('link-requests')
  async getLinkRequests(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.tenantService.getLinkRequestsForTenant(
      req.user.userId,
    );
  }

  // ============================================================
  // ACCEPT LINK REQUEST
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post('link-requests/:requestId/accept')
  async acceptLinkRequest(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Param('requestId') requestId: string,
  ) {
    return this.tenantService.acceptLinkRequest(
      req.user.userId,
      requestId,
    );
  }

  // ============================================================
  // REJECT LINK REQUEST
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post('link-requests/:requestId/reject')
  async rejectLinkRequest(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Param('requestId') requestId: string,
  ) {
    return this.tenantService.rejectLinkRequest(
      req.user.userId,
      requestId,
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

  // ============================================================
  // CREATE LINK REQUEST
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post('link-requests')
  async createLinkRequest(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Body()
    dto: CreateLinkRequestDto,
  ) {
    return this.tenantService.createLinkRequest(
      req.user.userId,
      dto,
    );
  }
}