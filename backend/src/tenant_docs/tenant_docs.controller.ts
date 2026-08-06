import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Req,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { TenantDocsService } from './tenant_docs.service';
import { UploadTenantDocDto } from './dto/upload-tenant_doc.dto';

@Controller('tenant_docs')
@UseGuards(JwtAuthGuard)
export class TenantDocsController {
  constructor(
    private readonly tenantDocsService: TenantDocsService,
  ) {}

  @Get()
  async findAll(@Req() req: any) {
    return this.tenantDocsService.findAll(
      req.user.userId,
    );
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file'),
  )
  async upload(
    @Req() req: any,

    @UploadedFile()
    file: Express.Multer.File,

    @Body()
    dto: UploadTenantDocDto,
  ) {
    return this.tenantDocsService.upload(
      req.user.userId,
      file,
      dto,
    );
  }

  @Delete(':id')
  async remove(
    @Req() req: any,

    @Param('id')
    id: string,
  ) {
    return this.tenantDocsService.delete(
      req.user.userId,
      id,
    );
  }
}