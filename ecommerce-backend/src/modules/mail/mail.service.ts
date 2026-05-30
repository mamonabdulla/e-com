import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private mailerService: MailerService) {}

  async sendOrderConfirmation(email: string, orderId: number, total: number) {
    await this.mailerService.sendMail({
      to: email,
      subject: 'Order Confirmed 🎉',
      html: `
        <h2>Thank you for your order!</h2>
        <p>Order ID: ${orderId}</p>
        <p>Total: ${total}</p>
      `,
    });
  }
}