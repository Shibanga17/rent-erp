import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Req,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import {
  FileInterceptor,
} from '@nestjs/platform-express';

import type { Request } from 'express';

import {
  JwtAuthGuard,
} from '../auth/jwt-auth.guard';

import {
  OwnerDocsService,
} from './owner_docs.service';

@Controller('owner_docs')
@UseGuards(JwtAuthGuard)
export class OwnerDocsController {

  constructor(
    private readonly ownerDocsService:
      OwnerDocsService,
  ) {}

  private getUserId(
    req: Request,
  ): string {

    const authUser =
      req.user as any;

    const userId =
      authUser?._id?.toString() ??
      authUser?.sub ??
      authUser?.userId ??
      authUser?.id;

    if (!userId) {
      throw new Error(
        'Unable to identify authenticated user',
      );
    }

    return userId;
  }

  @Get()
  async findOne(
    @Req() req: Request,
  ) {
    return this.ownerDocsService.findOne(
      this.getUserId(req),
    );
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file'),
  )
  async upload(
    @Req() req: Request,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return this.ownerDocsService.upload(
      this.getUserId(req),
      file,
    );
  }

  @Delete(':id')
  async remove(
    @Req() req: Request,

    @Param('id')
    id: string,
  ) {
    return this.ownerDocsService.delete(
      this.getUserId(req),
      id,
    );
  }
}