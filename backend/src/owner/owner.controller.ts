import {
  Controller,
  Get,
  Param,
  NotFoundException,
} from '@nestjs/common';

import { OwnerService } from './owner.service';

@Controller('owners')
export class OwnerController {
  constructor(
    private readonly ownerService: OwnerService,
  ) {}

  // ============================================================
  // PROPERTY OWNER DISPLAY - ADDED FOR PROPERTY DETAILS PAGE
  // ============================================================

  @Get(':id')
  async getOwner(
    @Param('id') id: string,
  ) {
    const owner =
      await this.ownerService.findById(id);

    if (!owner) {
      throw new NotFoundException(
        'Owner not found.',
      );
    }

    return owner;
  }

  // ============================================================
  // END PROPERTY OWNER DISPLAY
  // ============================================================
}