import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
  UnauthorizedException,
} from '@nestjs/common';

import { PropertiesService } from './properties.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('property')
export class PropertiesController {
  constructor(
    private readonly propertiesService: PropertiesService,
  ) {}

  // ============================================================
  // CREATE PROPERTY
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Post()
  createProperty(
    @Req() req: any,
    @Body() createPropertyDto: any,
  ) {
    const userId = this.getUserId(req);

    return this.propertiesService.create(
      createPropertyDto,
      userId,
    );
  }

  // ============================================================
  // GET ALL PROPERTIES
  // ============================================================

  @Get()
  findAllProperties() {
    return this.propertiesService.findAll();
  }

  // ============================================================
  // GET MY PROPERTIES
  // ============================================================

  @UseGuards(JwtAuthGuard)
  @Get('my')
  getMyProperties(@Req() req: any) {
    const userId = this.getUserId(req);

    return this.propertiesService.findAllByOwner(userId);
  }

  // ============================================================
  // GET PROPERTIES BY OWNER
  // ============================================================

  @Get('owner/:ownerId')
  getPropertiesByOwner(
    @Param('ownerId') ownerId: string,
  ) {
    return this.propertiesService.findAllByOwner(ownerId);
  }

  // ============================================================
  // GET SINGLE PROPERTY
  // ============================================================

  @Get(':id')
  getSingleProperty(
    @Param('id') id: string,
  ) {
    return this.propertiesService.findOne(id);
  }

  // ============================================================
  // USER ID
  // ============================================================

  private getUserId(req: any): string {
    const authUser = req.user;

    const userId =
      authUser?._id?.toString() ??
      authUser?.userId ??
      authUser?.sub ??
      authUser?.id;

    if (!userId) {
      throw new UnauthorizedException(
        'Authenticated user ID not found',
      );
    }

    return userId;
  }
}