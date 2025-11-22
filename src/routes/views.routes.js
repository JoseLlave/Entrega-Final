import { Router } from 'express';
import { requireAuth } from '../middleware/auth.middleware.js';
import Product from '../models/product.model.js';

const router = Router();

router.get('/', (req, res) => {
  res.render('home');
});

router.get('/login', (req, res) => {
  const error = req.query.error;
  res.render('login', { error });
});

router.get('/register', (req, res) => {
  res.render('register');
});

router.get('/forgot-password', (req, res) => {
  res.render('forgot-password');
});

router.get('/profile', requireAuth, (req, res) => {
  const userForTemplate = {
    ...req.user.toObject(),
    isAdmin: req.user.role === 'admin',
    createdAt: req.user.createdAt || new Date(),
    updatedAt: req.user.updatedAt || new Date()
  };
  
  res.render('profile', { 
    user: userForTemplate,
    wideLayout: true
  });
});

router.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
});

router.get('/reset-password', (req, res) => {
  const { token } = req.query;
  if (!token) {
    return res.redirect('/login');
  }
  res.render('reset-password', { token });
});

router.get('/products', requireAuth, async (req, res) => {
  try {
    const products = await Product.find({});
    
    res.render('products', { 
      user: {
        ...req.user.toObject(),
        isAdmin: req.user.role === 'admin'
      },
      products: products,
      wideLayout: true
    });
  } catch (error) {
    console.error('Error loading products:', error);
    res.render('products', { 
      user: {
        ...req.user.toObject(),
        isAdmin: req.user.role === 'admin'
      },
      products: [],
      wideLayout: true
    });
  }
});

router.get('/cart', requireAuth, (req, res) => {
  // 🆕 SOLO USUARIOS NORMALES PUEDEN VER EL CARRITO
  if (req.user.role === 'admin') {
    return res.redirect('/admin/products');
  }
  
  res.render('cart', { 
    user: {
      ...req.user.toObject(),
      isAdmin: false
    },
    wideLayout: true
  });
});

// 🆕 RUTA DE ADMIN SOLO PARA GESTIÓN DE PRODUCTOS
router.get('/admin/products', requireAuth, async (req, res) => {
  // ✅ VERIFICAR QUE SEA ADMIN
  if (req.user.role !== 'admin') {
    return res.redirect('/products');
  }
  
  try {
    const products = await Product.find({});
    res.render('admin-products', { 
      user: {
        ...req.user.toObject(),
        isAdmin: true
      },
      products: products,
      wideLayout: true
    });
  } catch (error) {
    console.error('Error loading admin products:', error);
    res.render('admin-products', { 
      user: {
        ...req.user.toObject(),
        isAdmin: true
      },
      products: [],
      wideLayout: true
    });
  }
});

export default router;