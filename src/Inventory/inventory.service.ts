import { Inventory } from './inventory.entity';
import { InventoryRepository } from './inventory.repository';
import { Product } from '../Product/product.entity';
import { AppDataSource } from '../data-source';
import { User } from '../User/user.entity';

export class InventoryService {
  private repository = InventoryRepository;

  async addProductToInventory(user: User, product: Product, size?: string): Promise<Inventory> {
    const exists = await this.repository.findOne({
      where: { user: { id: user.id }, product: { id: product.id } },
    });

    if (exists) throw new Error('Producte ja afegit a l’inventari');

    const entry = this.repository.create({
      user,
      product,
      size,
    });

    return this.repository.save(entry);
  }

  async removeProductFromInventory(user: User, productId: number): Promise<void> {
    const entry = await this.repository.findOne({
      where: { user: { id: user.id }, product: { id: productId } },
    });
    if (!entry) throw new Error('Producte no trobat a l’inventari');
    await this.repository.remove(entry);
  }

  async getUserInventory(user: User): Promise<Inventory[]> {
    return this.repository.find({ where: { user: { id: user.id } } });
  }
}
