import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(data: CreateUserDto) {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = this.userRepository.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  const savedUser = await this.userRepository.save(user);

  const { password, ...result } = savedUser;
  return result;
}

}