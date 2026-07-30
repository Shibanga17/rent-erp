import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { CreateLeaseDto } from './dto/create-lease.dto';
import { UpdateLeaseDto } from './dto/update-lease.dto';
import { LeaseService } from './lease.service';

@Controller('lease')
export class LeaseController {
  constructor(
    private readonly leaseService: LeaseService,
  ) {}

  @Post()
  create(
    @Body() createLeaseDto: CreateLeaseDto,
  ) {
    return this.leaseService.create(createLeaseDto);
  }

  @Get()
  findAll() {
    return this.leaseService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.leaseService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLeaseDto: UpdateLeaseDto,
  ) {
    return this.leaseService.update(id, updateLeaseDto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.leaseService.remove(id);
  }
}