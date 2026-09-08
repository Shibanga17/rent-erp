import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
  Param,
  Res,
  Query,
} from '@nestjs/common';

import { CreateOwnerTenantDto } from './dto/create-owner-tenant.dto';

import type { Response } from 'express';

import { OwnerTenantService } from './owner-tenant.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('owner-tenant')
export class OwnerTenantController {
  constructor(
    private readonly ownerTenantService: OwnerTenantService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createTenant(
    @Req() req: any,
    @Body() createTenantDto: CreateOwnerTenantDto,
  ) {
    return this.ownerTenantService.createTenant(
      req.user.userId,
      createTenantDto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async getMyTenants(@Req() req: any) {
    return this.ownerTenantService.findAllByOwner(
      req.user.userId,
    );
  }

  /**
   * Terminate a tenant's lease.
   *
   * POST /owner-tenant/:id/terminate
   */
  @UseGuards(JwtAuthGuard)
  @Post(':id/terminate')
  async terminateLease(
    @Req() req: any,
    @Param('id') tenantId: string,
  ) {
    return this.ownerTenantService.terminateLease(
      req.user.userId,
      tenantId,
    );
  }

  /**
   * Lease PDF
   */
  @Get(':id/lease')
  async downloadLease(
    @Param('id') tenantId: string,
    @Res() res: Response,
  ) {
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="Lease-Agreement-${tenantId}.pdf"`,
    });

    const pdfDoc =
      await this.ownerTenantService.generateLeasePdf(tenantId);

    pdfDoc.pipe(res);
    pdfDoc.end();
  }

  /**
   * Get tenant using linking code
   */
  @Get('link')
  async getTenantByLinkingCode(
    @Query('code') code: string,
  ) {
    return this.ownerTenantService.getTenantByLinkingCode(code);
  }

  @UseGuards(JwtAuthGuard)
@Post(':id/clear')
async clearTenantInformation(
  @Req() req: any,
  @Param('id') tenantId: string,
) {
  return this.ownerTenantService.clearTenantInformation(
    req.user.userId,
    tenantId,
  );
}
}