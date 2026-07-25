import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  User,
  UserDocument,
} from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(user: Partial<User>) {
    const emailExists = await this.userModel.findOne({
      email: user.email,
    });

    if (emailExists) {
      throw new BadRequestException(
        'Email already exists.',
      );
    }

    const phoneExists = await this.userModel.findOne({
      phone: user.phone,
    });

    if (phoneExists) {
      throw new BadRequestException(
        'Phone number already exists.',
      );
    }

    return this.userModel.create(user);
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({
      email,
    });
  }

  async findById(id: string) {
    return this.userModel.findById(id);
  }
}