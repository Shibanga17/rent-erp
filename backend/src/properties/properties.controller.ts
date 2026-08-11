import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 

@Controller('property') 
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  // 1. CREATE PROPERTY
  /*@Post()
  createProperty(@Body() createPropertyDto: any) {
    return this.propertiesService.create(createPropertyDto);
  } this is old code */

  // new create Property

  @UseGuards(JwtAuthGuard)
@Post()
createProperty(
  @Req() req: any,
  @Body() createPropertyDto: any,
) {

  return this.propertiesService.create(
    createPropertyDto,
    req.user.userId,
  );
}

  // 2. GET ALL PROPERTIES
  @Get()
  findAllProperties() {
    return this.propertiesService.findAll();
  }

  // -------------------------------------------------------------
  // STATIC ROUTES 
  // -------------------------------------------------------------

  // 3. GET "MY" PROPERTIES
  @UseGuards(JwtAuthGuard) 
  @Get('my')
  getMyProperties(@Req() req: any) {
    // FIXED: Changed from findMyProperties to findAllByOwner
    return this.propertiesService.findAllByOwner(req.user.userId);
  }

  // 4. GET BY OWNER ID
  @Get('owner/:ownerId')
  getPropertiesByOwner(@Param('ownerId') ownerId: string) {
    // FIXED: Changed from findByOwner to findAllByOwner
    return this.propertiesService.findAllByOwner(ownerId);
  }

  // -------------------------------------------------------------
  // DYNAMIC ROUTES
  // -------------------------------------------------------------

  // 5. GET SINGLE PROPERTY BY ID
  @Get(':id')
  getSingleProperty(@Param('id') id: string) {
    return this.propertiesService.findOne(id);
  }
}