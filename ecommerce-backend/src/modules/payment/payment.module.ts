import { Module } from '@nestjs/common';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

import { TypeOrmModule } from '@nestjs/typeorm';

import { Order } from '../order/entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order]),
  ],

  controllers: [PaymentController],

  providers: [PaymentService],
})
export class PaymentModule {}