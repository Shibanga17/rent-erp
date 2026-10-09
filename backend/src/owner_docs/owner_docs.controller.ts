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
  Body,
  BadRequestException,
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

  // ============================================================
  // GET USER ID
  // ============================================================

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
      throw new BadRequestException(
        'Unable to identify authenticated user.',
      );
    }

    return userId;
  }

  // ============================================================
  // IDENTIFICATION
  // ============================================================

  // GET /owner_docs
  @Get()
  async findIdentification(
    @Req() req: Request,
  ) {
    return this.ownerDocsService.findIdentification(
      this.getUserId(req),
    );
  }

  // POST /owner_docs/upload
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file'),
  )
  async uploadIdentification(
    @Req() req: Request,

    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return this.ownerDocsService.uploadIdentification(
      this.getUserId(req),
      file,
    );
  }

  // ============================================================
  // PROPERTY OWNERSHIP
  // ============================================================

  // GET /owner_docs/ownership
  @Get('ownership')
  async findOwnershipDocuments(
    @Req() req: Request,
  ) {
    return this.ownerDocsService.findOwnershipDocuments(
      this.getUserId(req),
    );
  }

  // POST /owner_docs/ownership/upload
  @Post('ownership/upload')
  @UseInterceptors(
    FileInterceptor('file'),
  )
  async uploadOwnershipDocument(
    @Req() req: Request,

    @UploadedFile()
    file: Express.Multer.File,

    @Body('propertyId')
    propertyId: string,
  ) {
    return this.ownerDocsService.uploadOwnershipDocument(
      this.getUserId(req),
      propertyId,
      file,
    );
  }

  // DELETE /owner_docs/ownership/:id
  @Delete('ownership/:id')
  async deleteOwnershipDocument(
    @Req() req: Request,

    @Param('id')
    id: string,
  ) {
    return this.ownerDocsService.deleteOwnershipDocument(
      this.getUserId(req),
      id,
    );
  }

  // ============================================================
  // DELETE IDENTIFICATION
  // ============================================================

  // DELETE /owner_docs/:id
  @Delete(':id')
  async deleteIdentification(
    @Req() req: Request,

    @Param('id')
    id: string,
  ) {
    return this.ownerDocsService.deleteIdentification(
      this.getUserId(req),
      id,
    );
  }
}