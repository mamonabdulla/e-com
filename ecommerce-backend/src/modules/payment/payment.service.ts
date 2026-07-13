import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';

import axios from 'axios';
import { Repository } from 'typeorm';

import { Order } from '../order/entities/order.entity';
import { OrderStatus } from '../order/enums/order-status.enum';

type PaymentCallbackData = {
  value_a?: string;
  tran_id?: string;
  [key: string]: unknown;
};

type PaymentCustomer = {
  name?: string;
  email?: string;
  phone?: string;
};

type SslCommerzResponse = {
  status?: string;
  failedreason?: string;
  GatewayPageURL?: string;
  [key: string]: unknown;
};

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    private readonly configService: ConfigService,
  ) {}

  async handleSuccess(data: PaymentCallbackData) {
    const orderId = this.getOrderId(data);

    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      return {
        message: 'Order not found',
      };
    }

    order.paymentStatus = 'paid';
    order.status = OrderStatus.PAID;

    if (
      typeof data.tran_id === 'string' &&
      data.tran_id.trim()
    ) {
      order.transactionId = data.tran_id.trim();
    }

    await this.orderRepository.save(order);

    return {
      message: 'Payment success',
    };
  }

  async handleFail(data: PaymentCallbackData) {
    const orderId = this.getOrderId(data);

    const order = await this.orderRepository.findOne({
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

  async handleCancel(data: PaymentCallbackData) {
    const orderId = this.getOrderId(data);

    const order = await this.orderRepository.findOne({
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

  async handleIPN(data: PaymentCallbackData) {
    const orderId = data.value_a
      ? Number(data.value_a)
      : null;

    return {
      message: 'IPN received',
      orderId:
        orderId && Number.isInteger(orderId)
          ? orderId
          : null,
    };
  }

  async createPaymentSession(
    orderId: number,
    amount: number,
    customer: PaymentCustomer,
  ) {
    if (!Number.isInteger(orderId) || orderId <= 0) {
      throw new BadRequestException(
        'A valid order ID is required',
      );
    }

    const totalAmount = Number(amount);

    if (
      !Number.isFinite(totalAmount) ||
      totalAmount <= 0
    ) {
      throw new BadRequestException(
        'A valid payment amount is required',
      );
    }

    const storeId =
      this.getRequiredConfiguration('SSLC_STORE_ID');

    const storePassword =
      this.getRequiredConfiguration('SSLC_STORE_PASS');

    const backendUrl = this.normalizeBaseUrl(
      this.getRequiredConfiguration('BACKEND_URL'),
    );

    const paymentData: Record<string, string> = {
      store_id: storeId,
      store_passwd: storePassword,
      total_amount: totalAmount.toFixed(2),
      currency: 'BDT',
      tran_id: `ORDER-${orderId}-${Date.now()}`,
      value_a: orderId.toString(),

      success_url: `${backendUrl}/payment/success`,
      fail_url: `${backendUrl}/payment/fail`,
      cancel_url: `${backendUrl}/payment/cancel`,
      ipn_url: `${backendUrl}/payment/ipn`,

      cus_name: customer?.name?.trim() || 'Customer',
      cus_email:
        customer?.email?.trim() ||
        'customer@example.com',
      cus_phone:
        customer?.phone?.trim() ||
        '0000000000',

      cus_add1: 'Dhaka',
      cus_city: 'Dhaka',
      cus_country: 'Bangladesh',

      shipping_method: 'NO',
      product_name: `Order ${orderId}`,
      product_category: 'Ecommerce',
      product_profile: 'general',
    };

    try {
      const response =
        await axios.post<SslCommerzResponse>(
          'https://sandbox.sslcommerz.com/gwprocess/v4/api.php',
          new URLSearchParams(paymentData),
          {
            headers: {
              'Content-Type':
                'application/x-www-form-urlencoded',
            },
          },
        );

      const gatewayUrl =
        response.data.GatewayPageURL;

      if (
        typeof gatewayUrl !== 'string' ||
        !gatewayUrl.trim()
      ) {
        throw new InternalServerErrorException(
          response.data.failedreason ||
            'SSLCommerz did not return a payment URL',
        );
      }

      return {
        message: 'Payment session created',
        gatewayUrl,
        sslResponse: response.data,
      };
    } catch (error: unknown) {
      if (
        error instanceof
        InternalServerErrorException
      ) {
        throw error;
      }

      console.error(
        'SSLCommerz session creation failed:',
        error,
      );

      throw new InternalServerErrorException(
        'Unable to create payment session',
      );
    }
  }

  private getOrderId(
    data: PaymentCallbackData,
  ): number {
    const orderId = Number(data.value_a);

    if (!Number.isInteger(orderId) || orderId <= 0) {
      throw new BadRequestException(
        'Invalid payment order reference',
      );
    }

    return orderId;
  }

  private getRequiredConfiguration(
    key: string,
  ): string {
    const value =
      this.configService.get<string>(key)?.trim();

    if (!value) {
      throw new InternalServerErrorException(
        `${key} is not configured`,
      );
    }

    return value;
  }

  private normalizeBaseUrl(url: string): string {
    return url.replace(/\/+$/, '');
  }
}