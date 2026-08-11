import {
  Controller,
  Get,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { Request } from 'express';

import { UsersService } from './users.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getCurrentUser(
    @Req()
    req: Request & {
      user: {
        userId: string;
      };
    },
  ) {
    return this.usersService.findCurrentUser(
      req.user.userId,
    );
  }

  // Get public owner information
  @Get(':id')
  async getUserById(
    @Param('id') id: string,
  ) {
    return this.usersService.findPublicUser(
      id,
    );
  }
}