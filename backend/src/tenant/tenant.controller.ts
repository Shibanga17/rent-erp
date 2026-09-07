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
  // SEARCH TENANT ACCOUNT FOR ONBOARDING
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('search/:tenantId')
  async searchTenant(
    @Param('tenantId') tenantId: string,
  ) {
    return this.tenantService.searchByTenantId(
      tenantId,
    );
  }

  // ============================================================
  // TENANT LINK REQUESTS
  // ============================================================
  //
  // These are tenancy requests sent by owners.
  //
  // GET /tenants/link-requests
  //
  // Returns all requests belonging to the logged-in tenant.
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


  @UseGuards(JwtAuthGuard)
@Post('link-requests')
async createLinkRequest(
  @Req() req: Request & { user: { userId: string } },
  @Body() dto: CreateLinkRequestDto,
) {
  return this.tenantService.createLinkRequest(
    req.user.userId,
    dto,
  );
}
}