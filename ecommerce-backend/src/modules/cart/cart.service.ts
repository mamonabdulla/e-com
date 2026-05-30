import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cart } from './entities/cart.entity';
import { Product } from '../product/entities/product.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async addToCart(userId: number, productId: number, quantity: number) {
    const existingItem = await this.cartRepository.findOne({
      where: {
        user: { id: userId },
        product: { id: productId },
      },
    });

    if (existingItem) {
      existingItem.quantity += quantity;
      return this.cartRepository.save(existingItem);
    }

    const cartItem = this.cartRepository.create({
      user: { id: userId } as any,
      product: { id: productId } as any,
      quantity,
    });

    return this.cartRepository.save(cartItem);
  }

  async updateQuantity(userId: number, productId: number, quantity: number) {
    const item = await this.cartRepository.findOne({
      where: {
        user: { id: userId },
        product: { id: productId },
      },
    });

    if (!item) {
      return { message: 'Item not found in cart' };
    }

    item.quantity = quantity;
    return this.cartRepository.save(item);
  }

  async removeFromCart(userId: number, cartId: number) {
    const item = await this.cartRepository.findOne({
      where: {
        id: cartId,
        user: { id: userId },
      },
    });

    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    return this.cartRepository.remove(item);
  }

  async getUserCart(userId: number) {
    return this.cartRepository.find({
      where: {
        user: { id: userId },
      },
      relations: ['product'],
    });
  }
}