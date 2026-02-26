// src/User/user.repository.ts
import { AppDataSource } from '../data-source';
import { User } from './user.entity';

export const UserRepository = {
  repository() {
    return AppDataSource.getRepository(User);
  },

  async findByEmail(email: string): Promise<User | null> {
    return this.repository().findOne({ where: { email } });
  },

  async findById(id: number): Promise<User | null> {
    return this.repository().findOne({ where: { id } });
  },

  async create(userData: Partial<User>): Promise<User> {
    const user = this.repository().create(userData);
    return this.repository().save(user);
  },

  async update(id: number, data: Partial<User>): Promise<User> {
    await this.repository().update(id, data);
    const updated = await this.findById(id);
    if (!updated) throw new Error('Usuari no trobat');
    return updated;
  },

  async findProfilePhotoByUserId(userId: number): Promise<string | null> {
    const user = await this.repository().findOne({ where: { id: userId } });
    return user?.profilePhotoUrl ?? null;
  }
};
