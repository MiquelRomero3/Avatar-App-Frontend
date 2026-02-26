import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Column } from 'typeorm';
import { User } from '../User/user.entity';
import { Product } from '../Product/product.entity';

@Entity('inventory')
export class Inventory {
  @PrimaryGeneratedColumn()
  id?: number;

  @ManyToOne(() => User, (user) => user.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @ManyToOne(() => Product, (product) => product.id, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product?: Product;
  
  @Column({ nullable: true })
  size?: string;
}
