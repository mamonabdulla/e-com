import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
  Patch,
  Delete,
  Param,
} from '@nestjs/common';

import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  addToCart(@Request() req, @Body() body: any) {
    const userId = req.user.sub;

    return this.cartService.addToCart(
      userId,
      body.productId,
      body.quantity,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  getMyCart(@Request() req) {
    const userId = req.user.sub;

    return this.cartService.getUserCart(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch()
  updateQuantity(@Request() req, @Body() body: any) {
    const userId = req.user.sub;

    return this.cartService.updateQuantity(
      userId,
      body.productId,
      body.quantity,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  removeFromCart(@Request() req, @Param('id') id: number) {
    const userId = req.user.sub;

    return this.cartService.removeFromCart(userId, Number(id));
  }
}