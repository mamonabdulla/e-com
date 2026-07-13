import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './modules/auth/auth.module';
import { CartModule } from './modules/cart/cart.module';
import { OrderModule } from './modules/order/order.module';
import { PaymentModule } from './modules/payment/payment.module';
import { ProductModule } from './modules/product/product.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => {
        const databaseUrl =
          configService.get<string>('DATABASE_URL');

        const commonConfiguration = {
          type: 'postgres' as const,
          autoLoadEntities: true,

          // Do not leave this enabled permanently in production.
          synchronize:
            configService.get<string>('DB_SYNC') === 'true',

          logging:
            configService.get<string>('DB_LOGGING') === 'true',
        };

        if (databaseUrl) {
          return {
            ...commonConfiguration,
            url: databaseUrl,
          };
        }

        return {
          ...commonConfiguration,
          host: configService.get<string>('DB_HOST'),
          port: Number(
            configService.get<string>('DB_PORT') ?? 5432,
          ),
          username:
            configService.get<string>('DB_USERNAME'),
          password:
            configService.get<string>('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME'),
        };
      },
    }),

    UserModule,
    AuthModule,
    ProductModule,
    CartModule,
    OrderModule,
    PaymentModule,
  ],
})
export class AppModule {}