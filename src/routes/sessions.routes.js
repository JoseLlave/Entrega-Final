import { Router } from 'express';
import { SessionsController } from '../controllers/sessions.controller.js';
import passport from 'passport';

const router = Router();
const sessionsController = new SessionsController();

// Rutas API existentes
router.post('/register', sessionsController.register);
router.post('/login', sessionsController.login);
router.get('/current', passport.authenticate('current', { session: false }), sessionsController.getCurrentUser);
router.post('/password-reset', sessionsController.requestPasswordReset);
router.post('/reset-password', sessionsController.resetPassword);

export default router;