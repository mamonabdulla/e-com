import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../user/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  // 🔐 GENERATE TOKENS
  async generateTokens(user: User) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const access_token = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });

    const refresh_token = this.jwtService.sign(payload, {
      expiresIn: '7d',
    });

    return { access_token, refresh_token };
  }

  // ✅ REGISTER
  async register(body: any) {
    if (!body.email || !body.password || !body.name) {
      throw new UnauthorizedException('Missing required fields');
    }

    const existingUser = await this.userRepository.findOne({
      where: { email: body.email },
    });

    if (existingUser) {
      throw new UnauthorizedException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user = this.userRepository.create({
      name: body.name,
      email: body.email,
      password: hashedPassword,
      role: 'customer',
    });

    const savedUser = await this.userRepository.save(user);

    const { password, ...result } = savedUser;

    return result;
  }

  // ✅ LOGIN (UPDATED WITH ROLE)
async login(email: string, password: string) {
  if (!email || !password) {
    throw new UnauthorizedException('Email and password required');
  }

  const user = await this.userRepository.findOne({
    where: { email },
  });

  if (!user || !user.password) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const tokens = await this.generateTokens(user);

  // 💾 SAVE REFRESH TOKEN IN DB
  user.refreshToken = tokens.refresh_token;
  await this.userRepository.save(user);

  // ✅ RETURN TOKENS + ROLE
  return {
    ...tokens,
    role: user.role,
  };
}

  async refreshToken(refreshToken: string) {
  try {
    // 🔓 decode token (no verify yet)
    const decoded: any = this.jwtService.verify(refreshToken);

    const userId = decoded.sub;

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Access denied');
    }

    // 🔐 compare stored token
    if (user.refreshToken !== refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const newAccessToken = this.jwtService.sign(payload, {
      expiresIn: '15m',
    });

    return {
      access_token: newAccessToken,
    };
  } catch (err) {
    throw new UnauthorizedException('Invalid refresh token');
  }
}
}