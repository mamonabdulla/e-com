import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../user/entities/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RolesGuard } from './guards/roles.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),

    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => {
        const jwtSecret = configService
          .get<string>('JWT_SECRET')
          ?.trim();

        if (!jwtSecret) {
          throw new Error(
            'JWT_SECRET is not configured',
          );
        }

        return {
          secret: jwtSecret,
          signOptions: {
            expiresIn: '1d' as const,
          },
        };
      },
    }),
  ],

  providers: [
    AuthService,
    RolesGuard,
  ],

  controllers: [
    AuthController,
  ],

  exports: [
    AuthService,
  ],
})
export class AuthModule {}