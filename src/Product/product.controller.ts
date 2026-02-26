import { Router } from 'express';
import { ProductService } from './product.service';
import { authMiddleware } from '../auth/auth.middleware';
import { adminMiddleware } from '../auth/auth.middleware';

const router = Router();
const productService = new ProductService();

// ✅ RUTES PÚBLIQUES PER USUARI NORMAL
router.get('/', authMiddleware, async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const product = await productService.getProductById(Number(req.params.id));
    res.json(product);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
});

// ✅ RUTES D’ADMIN
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

router.patch('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const updated = await productService.updateProduct(Number(req.params.id), req.body);
    res.json(updated);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await productService.deleteProduct(Number(req.params.id));
    res.json({ message: 'Producte eliminat correctament' });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
