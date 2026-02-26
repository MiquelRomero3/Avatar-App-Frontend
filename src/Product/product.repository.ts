import { AppDataSource } from '../data-source';
import { Product } from './product.entity';

export const ProductRepository = {
  repository() {
    return AppDataSource.getRepository(Product);
  },

  async create(productData: Partial<Product>): Promise<Product> {
    const product = this.repository().create(productData);
    return this.repository().save(product);
  },

  async findById(id: number): Promise<Product | null> {
    return this.repository().findOne({ where: { id } });
  },

  async findAll(): Promise<Product[]> {
    return this.repository().find();
  },

  async update(id: number, data: Partial<Product>): Promise<Product> {
    await this.repository().update(id, data);
    const updated = await this.findById(id);
    if (!updated) throw new Error('Producte no trobat');
    return updated;
  },

  async delete(id: number): Promise<void> {
    await this.repository().delete(id);
  }
};
