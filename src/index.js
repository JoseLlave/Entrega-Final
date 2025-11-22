import express from 'express';
import mongoose from 'mongoose';
import handlebars from 'express-handlebars';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import passport from './config/passport.config.js';
import sessionRoutes from './routes/sessions.routes.js';
import usersRoutes from './routes/users.routes.js';
import productsRoutes from './routes/products.routes.js';
import cartsRoutes from './routes/carts.routes.js';
import ticketsRoutes from './routes/tickets.routes.js';
import viewsRoutes from './routes/views.routes.js';
import { config } from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce')
  .then(() => console.log('✅ Conectado a MongoDB Atlas'))
  .catch(error => console.error('❌ Error conectando a MongoDB:', error));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(join(__dirname, '../public')));

app.use(session({
  secret: process.env.JWT_SECRET || 'fallback_secret',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

app.use(passport.initialize());

app.use((req, res, next) => {
  console.log('=== GLOBAL MIDDLEWARE ===');
  console.log('Path:', req.path);
  console.log('Cookies:', req.cookies ? 'Has cookies' : 'No cookies');
  
  passport.authenticate('current', { session: false }, (err, user, info) => {
    console.log('=== PASSPORT AUTH RESULT ===');
    console.log('User:', user ? user.email : 'No user');
    console.log('Error:', err);
    
    if (err) {
      res.locals.user = null;
      return next();
    }
    if (user) {
      console.log('✅ User authenticated globally:', user.email);
      req.user = user;
      res.locals.user = user;
    } else {
      console.log('❌ No user authenticated globally');
      res.locals.user = null;
    }
    next();
  })(req, res, next);
});

app.engine('handlebars', handlebars.engine({
  runtimeOptions: {
    allowProtoPropertiesByDefault: true,
    allowProtoMethodsByDefault: true,
  }
}));
app.set('views', join(__dirname, 'views'));
app.set('view engine', 'handlebars');

app.use('/api/sessions', sessionRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/carts', cartsRoutes);
app.use('/api/tickets', ticketsRoutes);
app.use('/', viewsRoutes);

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📧 Email service: ${process.env.EMAIL_USER ? 'Configurado' : 'No configurado'}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
});