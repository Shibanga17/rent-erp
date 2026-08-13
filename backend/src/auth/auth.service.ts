import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { UsersService } from '../users/users.service';
import { OwnerService } from '../owner/owner.service';
import { TenantService } from '../tenant/tenant.service';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import { UserRole } from '../users/schemas/user.schema';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly ownerService: OwnerService,
    private readonly tenantService: TenantService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      10,
    );

    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    if (user.role === UserRole.OWNER) {
      await this.ownerService.create(user._id);
    } else {
      await this.tenantService.create(user._id);
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      message: "Registration successful.",
      access_token: token,
      user: {
        _id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(
      loginDto.email,
    );

    if (!user) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    const validPassword = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!validPassword) {
      throw new UnauthorizedException(
        'Invalid email or password.',
      );
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      message: "Login successful.",
      access_token: token,
      user: {
        _id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    };
  }

  // --- GET PROFILE METHOD ---
  async getProfile(userId: string) {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const nameParts = (user.name || '').split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');

    let ownerData = {};
    if (user.role === UserRole.OWNER) {
      try {
        // FIXED: Casting to 'any' to bypass strict TypeScript checks on Mongoose documents,
        // and adding fallback empty strings so the frontend doesn't crash on null values.
        const owner: any = await this.ownerService.findById(userId);
        if (owner) {
          ownerData = {
            companyName: owner.companyName || '',
            tagline: owner.tagline || '',
            address: owner.address || '',
            gstin: owner.gstin || '',
            pan: owner.pan || '',
          };
        }
      } catch (error) {
        console.error("Could not fetch specific owner details", error);
      }
    }

    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      firstName,
      lastName,
      role: user.role,
      ...ownerData,
    };
  }
}