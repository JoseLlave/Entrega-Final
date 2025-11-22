import { Router } from 'express';
import { ProductsController } from '../controllers/products.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js'; // Cambia esta línea
import { isAdmin } from '../middleware/authorization.middleware.js';

const router = Router();
const productsController = new ProductsController();

router.get('/', productsController.getAllProducts);
router.get('/:id', productsController.getProductById);
router.post('/', requireAuth, isAdmin, productsController.createProduct);
router.put('/:id', requireAuth, isAdmin, productsController.updateProduct);
router.delete('/:id', requireAuth, isAdmin, productsController.deleteProduct);

export default router;