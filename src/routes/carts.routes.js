import { Router } from 'express';
import { CartsController } from '../controllers/carts.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { isUser } from '../middleware/authorization.middleware.js';

const router = Router();
const cartsController = new CartsController();

router.post('/', requireAuth, isUser, cartsController.createCart);
router.get('/:id', requireAuth, cartsController.getCartById);
router.post('/:cid/product/:pid', requireAuth, isUser, cartsController.addProductToCart);
router.delete('/:cid/product/:pid', requireAuth, isUser, cartsController.removeProductFromCart);
router.put('/:cid/product/:pid', requireAuth, isUser, cartsController.updateProductQuantity);
router.post('/:cid/purchase', requireAuth, isUser, cartsController.purchaseCart);
router.delete('/:cid', requireAuth, isUser, cartsController.clearCart);

export default router;