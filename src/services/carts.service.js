import { CartsRepository } from '../repositories/carts.repository.js';
import { ProductsRepository } from '../repositories/products.repository.js';
import { TicketsRepository } from '../repositories/tickets.repository.js';

export class CartsService {
  constructor() {
    this.cartsRepository = new CartsRepository();
    this.productsRepository = new ProductsRepository();
    this.ticketsRepository = new TicketsRepository(); // ✅ AGREGAR
  }

  async createCart() {
    try {
      return await this.cartsRepository.createCart();
    } catch (error) {
      throw error;
    }
  }

  async getCartById(id) {
    try {
      const cart = await this.cartsRepository.getCartById(id);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }
      return cart;
    } catch (error) {
      throw error;
    }
  }

  async addProductToCart(cartId, productId, quantity = 1) {
    try {
      // Verificar que el producto existe
      const product = await this.productsRepository.getProductById(productId);
      if (!product) {
        throw new Error('Producto no encontrado');
      }

      // Verificar stock
      if (product.stock < quantity) {
        throw new Error('Stock insuficiente');
      }

      const cart = await this.cartsRepository.getCartById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      // Buscar si el producto ya está en el carrito
      const existingProductIndex = cart.products.findIndex(
        item => item.product._id.toString() === productId
      );

      let updatedCart;
      if (existingProductIndex >= 0) {
        // Actualizar cantidad
        cart.products[existingProductIndex].quantity += quantity;
        updatedCart = await this.cartsRepository.updateCart(cartId, {
          products: cart.products
        });
      } else {
        // Agregar nuevo producto
        cart.products.push({ product: productId, quantity });
        updatedCart = await this.cartsRepository.updateCart(cartId, {
          products: cart.products
        });
      }

      return updatedCart;
    } catch (error) {
      throw error;
    }
  }

  async removeProductFromCart(cartId, productId) {
    try {
      const cart = await this.cartsRepository.getCartById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      const updatedProducts = cart.products.filter(
        item => item.product._id.toString() !== productId
      );

      return await this.cartsRepository.updateCart(cartId, {
        products: updatedProducts
      });
    } catch (error) {
      throw error;
    }
  }

  async updateProductQuantity(cartId, productId, quantity) {
    try {
      if (quantity <= 0) {
        throw new Error('La cantidad debe ser mayor a 0');
      }

      const cart = await this.cartsRepository.getCartById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      const productIndex = cart.products.findIndex(
        item => item.product._id.toString() === productId
      );

      if (productIndex === -1) {
        throw new Error('Producto no encontrado en el carrito');
      }

      // Verificar stock
      const product = await this.productsRepository.getProductById(productId);
      if (product.stock < quantity) {
        throw new Error('Stock insuficiente');
      }

      cart.products[productIndex].quantity = quantity;

      return await this.cartsRepository.updateCart(cartId, {
        products: cart.products
      });
    } catch (error) {
      throw error;
    }
  }

  async purchaseCart(cartId, user) {
    try {
      const cart = await this.getCartById(cartId);
      
      const productsWithStock = [];
      const productsWithoutStock = [];
      let totalAmount = 0;

      // Verificar stock para cada producto
      for (const item of cart.products) {
        const product = await this.productsRepository.getProductById(item.product._id);
        
        if (product.stock >= item.quantity) {
          // Producto disponible
          const subtotal = product.price * item.quantity;
          productsWithStock.push({
            product: product._id,
            quantity: item.quantity,
            price: product.price,
            subtotal: subtotal
          });
          totalAmount += subtotal;
          
          // Actualizar stock
          await this.productsRepository.updateProduct(product._id, {
            stock: product.stock - item.quantity
          });
        } else {
          // Producto sin stock suficiente
          productsWithoutStock.push(item);
        }
      }

      // Generar ticket solo si hay productos con stock
      if (productsWithStock.length > 0) {
        const ticket = await this.ticketsRepository.createTicket({
          code: await this.generateUniqueCode(),
          amount: totalAmount,
          purchaser: user._id,
          products: productsWithStock
        });

        // Actualizar carrito con productos sin stock
        await this.cartsRepository.updateCart(cartId, {
          products: productsWithoutStock
        });

        return {
          ticket,
          productsWithoutStock: productsWithoutStock.map(item => ({
            product: item.product,
            quantity: item.quantity,
            reason: 'Stock insuficiente'
          }))
        };
      }

      throw new Error('No hay productos con stock suficiente para completar la compra');
    } catch (error) {
      throw error;
    }
  }

  async generateUniqueCode() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 9);
    return `TICKET-${timestamp}-${random}`.toUpperCase();
  }
  
  async clearCart(cartId) {
    try {
      return await this.cartsRepository.clearCart(cartId);
    } catch (error) {
      throw error;
    }
  }
}