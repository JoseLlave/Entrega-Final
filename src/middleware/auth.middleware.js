import passport from 'passport';

export const authenticateJWT = passport.authenticate('jwt', { session: false });

export const authenticateCurrent = passport.authenticate('current', { session: false });

export const requireAuth = (req, res, next) => {
  passport.authenticate('current', { session: false }, (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Error de autenticación' });
    }
    if (!user) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    req.user = user;
    next();
  })(req, res, next);
};
