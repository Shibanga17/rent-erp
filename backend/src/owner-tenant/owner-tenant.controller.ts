// import { Controller, Post, Get, Body, UseGuards, Req, Param, Res } from '@nestjs/common';
// import type { Response } from 'express';
// import { OwnerTenantService } from './owner-tenant.service';
// import { CreateOwnerTenantDto } from './dto/create-owner-tenant.dto';
// import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 

// @UseGuards(JwtAuthGuard)
// @Controller('owner-tenant') 
// export class OwnerTenantController {
//   constructor(private readonly ownerTenantService: OwnerTenantService) {}

//   @Post()
//   async createTenant(@Req() req: any, @Body() createTenantDto: CreateOwnerTenantDto) {
//     return this.ownerTenantService.createTenant(req.user.userId, createTenantDto);
//   }

//   @Get()
//   async getMyTenants(@Req() req: any) {
//     return this.ownerTenantService.findAllByOwner(req.user.userId);
//   }

// //   @Get(':id/lease')
// //   async downloadLease(@Param('id') tenantId: string, @Res() res: Response) {
// //     res.set({
// //       'Content-Type': 'application/pdf',
// //       'Content-Disposition': `attachment; filename="Lease-Agreement-${tenantId}.pdf"`,
// //     });

// //     const pdfDoc = await this.ownerTenantService.generateLeasePdf(tenantId);
// //     pdfDoc.pipe(res);
// //     pdfDoc.end();
// //   }
// }



import { Controller, Post, Get, Body, UseGuards, Req, Param, Res } from '@nestjs/common';
import type { Response } from 'express';
import { OwnerTenantService } from './owner-tenant.service';
import { CreateOwnerTenantDto } from './dto/create-owner-tenant.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 
import { Query } from '@nestjs/common';


@Controller('owner-tenant') 
export class OwnerTenantController {
  constructor(private readonly ownerTenantService:OwnerTenantService) {}

  // Protected by Guard
  @UseGuards(JwtAuthGuard)
  @Post()
  async createTenant(@Req() req: any, @Body() createTenantDto: CreateOwnerTenantDto) {
    return this.ownerTenantService.createTenant(req.user.userId, createTenantDto);
  }

  // Protected by Guard
  @UseGuards(JwtAuthGuard)
  @Get()
  async getMyTenants(@Req() req: any) {
    return this.ownerTenantService.findAllByOwner(req.user.userId);
  }

  // PUBLIC so you can test the PDF download right in your browser tab!
  @Get(':id/lease')
  async downloadLease(@Param('id') tenantId: string, @Res() res: Response) {
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="Lease-Agreement-${tenantId}.pdf"`,
    });

    const pdfDoc = await this.ownerTenantService.generateLeasePdf(tenantId);
    pdfDoc.pipe(res);
    pdfDoc.end();
  }

  @Get('link')
async getTenantByLinkingCode(
  @Query('code') code: string,
) {
  return this.ownerTenantService.getTenantByLinkingCode(code);
}
}