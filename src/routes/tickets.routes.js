import { Router } from 'express';
import { TicketsController } from '../controllers/tickets.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { isUser } from '../middleware/authorization.middleware.js';

const router = Router();
const ticketsController = new TicketsController();

router.post('/:cid/purchase', requireAuth, isUser, ticketsController.processPurchase);
router.get('/:id', requireAuth, ticketsController.getTicketById);
router.get('/', requireAuth, ticketsController.getTicketsByUser);

export default router;