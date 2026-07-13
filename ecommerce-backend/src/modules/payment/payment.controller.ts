import {
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  Res,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { Response } from 'express';

import { PaymentService } from './payment.service';

type PaymentCustomer = {
  name?: string;
  email?: string;
  phone?: string;
};

type InitiatePaymentBody = {
  orderId: number;
  amount: number;
  customer: PaymentCustomer;
};

type PaymentCallbackBody = {
  value_a?: string;
  tran_id?: string;
  [key: string]: unknown;
};

@Controller('payment')
export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly configService: ConfigService,
  ) {}

  @Post('initiate')
  async initiate(@Body() body: InitiatePaymentBody) {
    return this.paymentService.createPaymentSession(
      body.orderId,
      body.amount,
      body.customer,
    );
  }

  @Post('success')
  async success(
    @Body() body: PaymentCallbackBody,
    @Res() response: Response,
  ) {
    await this.paymentService.handleSuccess(body);

    return response.redirect(
      `${this.getFrontendUrl()}/payment/success`,
    );
  }

  @Post('fail')
  async fail(
    @Body() body: PaymentCallbackBody,
    @Res() response: Response,
  ) {
    await this.paymentService.handleFail(body);

    return response.redirect(
      `${this.getFrontendUrl()}/payment/fail`,
    );
  }

  @Post('cancel')
  async cancel(
    @Body() body: PaymentCallbackBody,
    @Res() response: Response,
  ) {
    await this.paymentService.handleCancel(body);

    return response.redirect(
      `${this.getFrontendUrl()}/payment/fail`,
    );
  }

  @Post('ipn')
  async ipn(@Body() body: PaymentCallbackBody) {
    return this.paymentService.handleIPN(body);
  }

  private getFrontendUrl(): string {
    const frontendUrl = this.configService
      .get<string>('FRONTEND_URL')
      ?.trim();

    if (!frontendUrl) {
      throw new InternalServerErrorException(
        'FRONTEND_URL is not configured',
      );
    }

    return frontendUrl.replace(/\/+$/, '');
  }
}