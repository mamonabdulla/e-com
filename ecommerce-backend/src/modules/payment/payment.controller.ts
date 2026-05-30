import {
  Controller,
  Post,
  Body,
  Res,
} from '@nestjs/common';

import type { Response } from 'express';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  // 🔵 INITIATE PAYMENT
  @Post('initiate')
  async initiate(@Body() body: any) {
    return this.paymentService.createPaymentSession(
      body.orderId,
      body.amount,
      body.customer,
    );
  }

  // 🟢 PAYMENT SUCCESS
  @Post('success')
  async success(
    @Body() body: any,
    @Res() res: Response,
  ) {
    await this.paymentService.handleSuccess(body);

    return res.redirect(
      'http://localhost:3001/payment/success',
    );
  }

  // 🔴 PAYMENT FAILED
  @Post('fail')
  async fail(
    @Body() body: any,
    @Res() res: Response,
  ) {
    await this.paymentService.handleFail(body);

    return res.redirect(
      'http://localhost:3001/payment/fail',
    );
  }

  // ⚪ PAYMENT CANCEL
  @Post('cancel')
  async cancel(
    @Body() body: any,
    @Res() res: Response,
  ) {
    await this.paymentService.handleCancel(body);

    return res.redirect(
      'http://localhost:3001/payment/fail',
    );
  }

  // 📡 IPN
  @Post('ipn')
  async ipn(@Body() body: any) {
    return this.paymentService.handleIPN(body);
  }
}