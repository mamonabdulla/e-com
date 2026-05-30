import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  // CREATE PRODUCT
  async createProduct(data: any) {
    const product = this.productRepository.create({
      ...data,
      isActive: true,
    });

    return this.productRepository.save(product);
  }

  // GET ALL PRODUCTS (ONLY ACTIVE)
  async getAllProducts() {
    return this.productRepository.find({
      where: { isActive: true },
    });
  }

  // GET SINGLE PRODUCT
  async getProductById(id: number) {
    const product = await this.productRepository.findOne({
      where: { id, isActive: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // UPDATE PRODUCT
  async updateProduct(id: number, data: any) {
    const product = await this.productRepository.findOne({
      where: { id, isActive: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    await this.productRepository.update(id, data);

    return this.productRepository.findOne({
      where: { id },
    });
  }

  // DELETE PRODUCT (SOFT DELETE)
  async deleteProduct(id: number) {
    const product = await this.productRepository.findOne({
      where: { id, isActive: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    product.isActive = false;

    await this.productRepository.save(product);

    return {
      message: 'Product removed successfully',
    };
  }
}