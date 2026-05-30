import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
} from 'typeorm';

import { Order } from './order.entity';
import { Product } from '../../product/entities/product.entity';

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  // 🔗 which order (FIXED RELATION)
  @ManyToOne(() => Order, (order) => order.items)
  order: Order;

  // 🔗 which product
  @ManyToOne(() => Product)
  product: Product;

  // 📦 quantity
  @Column()
  quantity: number;

  // 💰 price at time of purchase
  @Column('decimal')
  price: number;
}