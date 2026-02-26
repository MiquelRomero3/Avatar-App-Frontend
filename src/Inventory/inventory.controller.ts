import { Router } from 'express';
import { InventoryService } from './inventory.service';
import { authMiddleware } from '../auth/auth.middleware';
import { AppDataSource } from '../data-source';
import { Product } from '../Product/product.entity';
import { User } from '../User/user.entity';

const router = Router();
const service = new InventoryService();

// GET /inventory → llistar productes de l’usuari
router.get('/', authMiddleware, async (req, res) => {
  try {
    const user = await AppDataSource.getRepository(User).findOneBy({ id: req.user!.userId });
    if (!user) return res.status(404).json({ message: 'Usuari no trobat' });

    const inventory = await service.getUserInventory(user);
    res.json(inventory);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// POST /inventory/:productId → afegir producte amb talla
router.post('/:productId', authMiddleware, async (req, res) => {
  try {
    const user = await AppDataSource.getRepository(User).findOneBy({ id: req.user!.userId });
    if (!user) return res.status(404).json({ message: 'Usuari no trobat' });

    const product = await AppDataSource.getRepository(Product).findOneBy({ id: Number(req.params.productId) });
    if (!product) return res.status(404).json({ message: 'Producte no trobat' });

    const { size } = req.body; // talla opcional
    const entry = await service.addProductToInventory(user, product, size);
    res.status(201).json(entry);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /inventory/:productId → treure producte
router.delete('/:productId', authMiddleware, async (req, res) => {
  try {
    const user = await AppDataSource.getRepository(User).findOneBy({ id: req.user!.userId });
    if (!user) return res.status(404).json({ message: 'Usuari no trobat' });

    await service.removeProductFromInventory(user, Number(req.params.productId));
    res.json({ message: 'Producte eliminat de l’inventari' });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
