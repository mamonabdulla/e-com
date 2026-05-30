import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import axios from 'axios';

import { Order } from '../order/entities/order.entity';
import { OrderStatus } from '../order/enums/order-status.enum';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  // ✅ PAYMENT SUCCESS
  async handleSuccess(data: any) {
    console.log('PAYMENT SUCCESS:', data);

    // SSL sends value_a back
    const orderId = Number(data.value_a);

    const order =
      await this.orderRepository.findOne({
        where: { id: orderId },
      });

    if (!order) {
      return {
        message: 'Order not found',
      };
    }

    // ✅ UPDATE ORDER
    order.paymentStatus = 'paid';

    // ✅ FIXED
    order.status = OrderStatus.PAID;

    order.transactionId = data.tran_id;

    await this.orderRepository.save(order);

    return {
      message: 'Payment success',
    };
  }

  // ❌ PAYMENT FAILED
  async handleFail(data: any) {
    console.log('PAYMENT FAILED:', data);

    const orderId = Number(data.value_a);

    const order =
      await this.orderRepository.findOne({
        where: { id: orderId },
      });

    if (!order) {
      return {
        message: 'Order not found',
      };
    }

    order.paymentStatus = 'failed';

    await this.orderRepository.save(order);

    return {
      message: 'Payment failed',
    };
  }

  // ⚪ PAYMENT CANCELLED
  async handleCancel(data: any) {
    console.log('PAYMENT CANCELLED:', data);

    const orderId = Number(data.value_a);

    const order =
      await this.orderRepository.findOne({
        where: { id: orderId },
      });

    if (!order) {
      return {
        message: 'Order not found',
      };
    }

    order.paymentStatus = 'cancelled';

    await this.orderRepository.save(order);

    return {
      message: 'Payment cancelled',
    };
  }

  // 📡 IPN
  async handleIPN(data: any) {
    console.log('IPN received:', data);

    return {
      message: 'IPN received',
    };
  }

  // 🚀 CREATE PAYMENT SESSION
  async createPaymentSession(
    orderId: number,
    amount: number,
    customer: any,
  ) {
    const data = {
      store_id: process.env.SSLC_STORE_ID || '',

      store_passwd:
        process.env.SSLC_STORE_PASS || '',

      total_amount: amount.toString(),

      currency: 'BDT',

      tran_id: `ORDER-${orderId}-${Date.now()}`,

      // ✅ FIXED
      value_a: orderId.toString(),

      success_url:
        'http://localhost:3000/payment/success',

      fail_url:
        'http://localhost:3000/payment/fail',

      cancel_url:
        'http://localhost:3000/payment/cancel',

      ipn_url:
        'http://localhost:3000/payment/ipn',

      cus_name: customer.name || '',

      cus_email: customer.email || '',

      cus_phone:
        customer.phone || '0000000000',

      cus_add1: 'Dhaka',

      cus_city: 'Dhaka',

      cus_country: 'Bangladesh',
    };

    const response = await axios.post(
      'https://sandbox.sslcommerz.com/gwprocess/v4/api.php',

      new URLSearchParams(data),

      {
        headers: {
          'Content-Type':
            'application/x-www-form-urlencoded',
        },
      },
    );

    return {
      message: 'Payment session created',

      gatewayUrl:
        response.data.GatewayPageURL,

      sslResponse: response.data,
    };
  }
}