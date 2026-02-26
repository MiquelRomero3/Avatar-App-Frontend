import 'reflect-metadata';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column()
  name?: string;

  @Column({ unique: true })
  email?: string;

  @Column()
  password?: string;

  @Column({ nullable: true })
  height?: number;

  @Column({ nullable: true })
  chest?: number;

  @Column({ nullable: true })
  waist?: number;

  @Column({ nullable: true })
  hips?: number;

  @Column({ nullable: true, name: 'profile_photo_url' })
  profilePhotoUrl?: string;

  @Column({ nullable: true, name: 'try_on_photo_url' })
  tryOnPhotoUrl?: string;

  @Column({ nullable: true })
  sex?: string;

  @Column({ name: 'is_admin', default: false })
  isAdmin?: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt?: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt?: Date;
}
