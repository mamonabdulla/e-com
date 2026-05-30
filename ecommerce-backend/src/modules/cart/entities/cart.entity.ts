import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import { User } from '../../user/entities/user.entity';
import { Product } from '../../product/entities/product.entity';

@Entity()
export class Cart {
  @PrimaryGeneratedColumn()
  id: number;

  // 🔗 which user owns this cart item
  @ManyToOne(() => User)
  user: User;

  // 🔗 which product is added
 @ManyToOne(() => Product, {
  onDelete: 'CASCADE',
})
product: Product;

  // 🛒 quantity of product
  @Column({ default: 1 })
  quantity: number;
}