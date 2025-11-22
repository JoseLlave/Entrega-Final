import { CartsService } from '../services/carts.service.js';

export class CartsController {
  constructor() {
    this.cartsService = new CartsService();
  }

  createCart = async (req, res) => {
    try {
      const cart = await this.cartsService.createCart();
      
      res.status(201).json({
        message: 'Carrito creado exitosamente',
        cart
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  getCartById = async (req, res) => {
    try {
      const { id } = req.params;
      
      const cart = await this.cartsService.getCartById(id);
      
      res.json({ cart });
    } catch (error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  addProductToCart = async (req, res) => {
    try {
      const { cid, pid } = req.params;
      const { quantity = 1 } = req.body;
      
      const cart = await this.cartsService.addProductToCart(cid, pid, parseInt(quantity));
      
      res.json({
        message: 'Producto agregado al carrito exitosamente',
        cart
      });
    } catch (error) {
      if (error.message.includes('no encontrado') || error.message.includes('Stock insuficiente')) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  removeProductFromCart = async (req, res) => {
    try {
      const { cid, pid } = req.params;
      
      const cart = await this.cartsService.removeProductFromCart(cid, pid);
      
      res.json({
        message: 'Producto removido del carrito exitosamente',
        cart
      });
    } catch (error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  updateProductQuantity = async (req, res) => {
    try {
      const { cid, pid } = req.params;
      const { quantity } = req.body;
      
      if (!quantity || quantity <= 0) {
        return res.status(400).json({ error: 'La cantidad debe ser mayor a 0' });
      }
      
      const cart = await this.cartsService.updateProductQuantity(cid, pid, parseInt(quantity));
      
      res.json({
        message: 'Cantidad actualizada exitosamente',
        cart
      });
    } catch (error) {
      if (error.message.includes('no encontrado') || error.message.includes('Stock insuficiente')) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  purchaseCart = async (req, res) => {
    try {
      const { cid } = req.params;
      const user = req.user;
      
      const result = await this.cartsService.purchaseCart(cid, user);
      
      res.json({
        message: 'Compra procesada exitosamente',
        ticket: result.ticket,
        productsWithoutStock: result.productsWithoutStock
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };

  clearCart = async (req, res) => {
    try {
      const { cid } = req.params;
      
      const cart = await this.cartsService.clearCart(cid);
      
      res.json({
        message: 'Carrito vaciado exitosamente',
        cart
      });
    } catch (error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };
}