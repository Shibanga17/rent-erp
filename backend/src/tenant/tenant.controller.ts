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

@Get('lease')
@UseGuards(JwtAuthGuard)
getLease(@Req() req: any) {
  return this.tenantService.getLease(req.user.userId);
}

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

@Post('link')
@UseGuards(JwtAuthGuard)
linkTenant(
  @Req() req: any,
  @Body() body: { linkingCode: string },
) {
  return this.tenantService.linkTenant(
    req.user.userId,
    body.linkingCode,
  );
}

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