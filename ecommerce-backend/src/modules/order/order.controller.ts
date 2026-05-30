import {
  Controller,
  Post,
  Get,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';

import { OrderService } from './order.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { OrderStatus } from './enums/order-status.enum';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  // 🧾 PLACE ORDER
  @UseGuards(JwtAuthGuard)
  @Post()
  createOrder(@Request() req) {
    const userId = req.user.sub;
    return this.orderService.createOrder(userId);
  }

  // 📦 GET MY ORDERS
  @UseGuards(JwtAuthGuard)
  @Get()
  getMyOrders(@Request() req) {
    const userId = req.user.sub;
    return this.orderService.getUserOrders(userId);
  }

  // 🔐 ADMIN: UPDATE ORDER STATUS
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: OrderStatus,
  ) {
    return this.orderService.updateOrderStatus(Number(id), status);
  }
}