import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';

// Changed to 'property' to match your frontend fetch URL perfectly
@Controller('property') 
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  create(@Body() createPropertyDto: CreatePropertyDto) {
    return this.propertiesService.create(createPropertyDto);
  }
  
  @Get()
  findAll() {
    return this.propertiesService.findAll();
  }

  @Get('owner/:ownerId')
  findAllByOwner(@Param('ownerId') ownerId: string) {
    return this.propertiesService.findAllByOwner(ownerId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.propertiesService.findOne(id);
  }
}