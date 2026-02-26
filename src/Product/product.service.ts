import { ProductRepository } from './product.repository';
import { Product } from './product.entity';

export class ProductService {
  private repository = ProductRepository;

  async createProduct(data: Partial<Product>): Promise<Product> {
    return this.repository.create(data);
  }

  async getProductById(id: number): Promise<Product> {
    const product = await this.repository.findById(id);
    if (!product) throw new Error('Producte no trobat');
    return product;
  }

  async getAllProducts(): Promise<Product[]> {
    return this.repository.findAll();
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    return this.repository.update(id, data);
  }

  async deleteProduct(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
