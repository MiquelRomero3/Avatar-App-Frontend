import { AppDataSource } from '../data-source';
import { Inventory } from './inventory.entity';

// Recuperem el Repository de TypeORM
export const InventoryRepository = AppDataSource.getRepository(Inventory);
