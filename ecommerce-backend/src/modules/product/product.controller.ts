import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Patch,
  Delete,
} from '@nestjs/common';

import { ProductService } from './product.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // 🔒 ADMIN ONLY
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  createProduct(@Body() body: any) {
    return this.productService.createProduct(body);
  }

  // 🌍 PUBLIC
  @Get()
  getAllProducts() {
    return this.productService.getAllProducts();
  }

  // 🌍 PUBLIC - SINGLE PRODUCT (THIS WAS MISSING)
  @Get(':id')
  getProductById(@Param('id') id: number) {
    return this.productService.getProductById(id);
  }


    // 🔒 ADMIN ONLY - UPDATE PRODUCT
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Patch(':id')
  updateProduct(
    @Param('id') id: number,
    @Body() body: any,
  ) {
    return this.productService.updateProduct(id, body);
  }

  // 🔒 ADMIN ONLY - DELETE PRODUCT
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  deleteProduct(@Param('id') id: number) {
    return this.productService.deleteProduct(id);
  }
}