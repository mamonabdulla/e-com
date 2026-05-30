import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Cart } from '../cart/entities/cart.entity';
import { User } from '../user/entities/user.entity'; // ✅ ADD THIS

import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { MailModule } from '../mail/mail.module'; // ✅ ADD THIS

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem, Cart, User]),
    MailModule, // ✅ REQUIRED for email
  ],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}