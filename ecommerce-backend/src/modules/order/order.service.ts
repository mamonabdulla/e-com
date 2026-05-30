import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Cart } from '../cart/entities/cart.entity';
import { OrderStatus } from './enums/order-status.enum';
import { User } from '../user/entities/user.entity';
import { MailService } from '../mail/mail.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly mailService: MailService,
  ) {}

  // 🔒 STATUS WORKFLOW RULES
  private readonly allowedTransitions: Record<string, string[]> = {
    pending: ['paid', 'cancelled'],
    paid: ['shipped', 'cancelled'],
    shipped: ['delivered'],
    delivered: [],
    cancelled: [],
  };

  // 🧾 CREATE ORDER FROM CART
  async createOrder(userId: number) {
    const cartItems = await this.cartRepository.find({
      where: { user: { id: userId } },
      relations: ['product'],
    });

    if (!cartItems.length) {
      return { message: 'Cart is empty' };
    }

    // 🔍 get user email
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      return { message: 'User not found' };
    }

    let totalAmount = 0;

    cartItems.forEach((item) => {
      totalAmount += Number(item.product.price) * item.quantity;
    });

    const order = this.orderRepository.create({
      user: { id: userId } as any,
      totalAmount,
      status: OrderStatus.PENDING,
    });

    const savedOrder = await this.orderRepository.save(order);

    const orderItems = cartItems.map((item) =>
      this.orderItemRepository.create({
        order: savedOrder as any,
        product: item.product,
        quantity: item.quantity,
        price: item.product.price,
      }),
    );

    await this.orderItemRepository.save(orderItems);

    await this.cartRepository.delete({ user: { id: userId } });

    // 📧 SEND EMAIL
    await this.mailService.sendOrderConfirmation(
      user.email,
      savedOrder.id,
      totalAmount,
    );

    return {
      message: 'Order placed successfully',
      orderId: savedOrder.id,
      totalAmount,
    };
  }

  // 📦 GET USER ORDERS
  async getUserOrders(userId: number) {
    return this.orderRepository.find({
      where: { user: { id: userId } },
      relations: ['items', 'items.product'],
    });
  }

  // 🔄 UPDATE ORDER STATUS (ADMIN)
  async updateOrderStatus(orderId: number, status: OrderStatus) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      return { message: 'Order not found' };
    }

    const currentStatus = order.status;

    const allowed = this.allowedTransitions[currentStatus] || [];

    if (!allowed.includes(status)) {
      return {
        message: `Invalid status change: ${currentStatus} → ${status}`,
        allowedNext: allowed,
      };
    }

    order.status = status;

    const updatedOrder = await this.orderRepository.save(order);

    return {
      message: 'Order status updated successfully',
      order: updatedOrder,
    };
  }
}