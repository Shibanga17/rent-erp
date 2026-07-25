import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { Request } from 'express';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

import { PropertyService } from './property.service';
import { CreatePropertyDto } from './dto/create-property.dto';

@Controller('property')
@UseGuards(JwtAuthGuard)
export class PropertyController {
  constructor(
    private readonly propertyService: PropertyService,
  ) {}

  @Roles('OWNER')
  @UseGuards(RolesGuard)
  @Post()
  async create(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
    @Body()
    createPropertyDto: CreatePropertyDto,
  ) {
    return this.propertyService.create(
      req.user.userId,
      createPropertyDto,
    );
  }

  @Get()
  async findAll() {
    return this.propertyService.findAll();
  }

  @Roles('OWNER')
  @UseGuards(RolesGuard)
  @Get('my')
  async findMyProperties(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.propertyService.findMyProperties(
      req.user.userId,
    );
  }

  @Get(':id')
  async findById(
    @Param('id')
    id: string,
  ) {
    return this.propertyService.findById(id);
  }

@Roles('OWNER')
@UseGuards(RolesGuard)
@Patch(':id')
async update(
  @Req()
  req: Request & {
    user: {
      userId: string;
    };
  },

  @Param('id')
  id: string,

  @Body()
  updateData: Partial<CreatePropertyDto>,
) {
  return this.propertyService.update(
    req.user.userId,
    id,
    updateData,
  );
}

@Roles('OWNER')
@UseGuards(RolesGuard)
@Delete(':id')
async delete(
  @Req()
  req: Request & {
    user: {
      userId: string;
    };
  },

  @Param('id')
  id: string,
) {
  return this.propertyService.delete(
    req.user.userId,
    id,
  );
}
}