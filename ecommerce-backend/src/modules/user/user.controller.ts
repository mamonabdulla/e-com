import {
  Controller,
  Get,
  UseGuards,
  Request,
  Delete,
  Param,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('user')
export class UserController {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // 👤 USER PROFILE
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  // ❌ ADMIN DELETE USER (SOFT DELETE)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  async deleteUser(@Param('id') id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // ⚠️ IMPORTANT: only works if you added this field in entity
    (user as any).isActive = false;

    return this.userRepository.save(user);
  }

  // 🔒 ADMIN TEST
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get('admin-test')
  adminTest(@Request() req) {
    return {
      message: 'You are ADMIN',
      user: req.user,
    };
  }

  // 🔥 ADMIN: GET ALL USERS
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()

  async getAllUsers() {
    return this.userRepository.find({
      select: ['id', 'name', 'email', 'role', 'createdAt'],
    });
  }
}