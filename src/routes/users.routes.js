import { Router } from 'express';
import { UsersController } from '../controllers/users.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { isAdmin } from '../middleware/authorization.middleware.js';

const router = Router();
const usersController = new UsersController();

router.get('/', requireAuth, isAdmin, usersController.getAllUsers);
router.put('/:id/role', requireAuth, isAdmin, usersController.updateUserRole);
router.delete('/:id', requireAuth, isAdmin, usersController.deleteUser);

export default router;