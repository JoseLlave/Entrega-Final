import { TicketsRepository } from '../repositories/tickets.repository.js';
import { CartsRepository } from '../repositories/carts.repository.js';
import { ProductsRepository } from '../repositories/products.repository.js';
import { UsersRepository } from '../repositories/users.repository.js';
import { EmailService } from './email.service.js';

export class TicketsService {
  constructor() {
    this.ticketsRepository = new TicketsRepository();
    this.cartsRepository = new CartsRepository();
    this.productsRepository = new ProductsRepository();
    this.usersRepository = new UsersRepository();
    this.emailService = new EmailService();
  }

  generateTicketCode() {
    return `TICKET-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }

  async processPurchase(cartId, purchaserId) {
    try {
      const cart = await this.cartsRepository.getCartById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      const purchaser = await this.usersRepository.getUserById(purchaserId);
      if (!purchaser) {
        throw new Error('Usuario no encontrado');
      }

      let totalAmount = 0;
      const purchasedProducts = [];
      const unprocessedProducts = [];

      for (const item of cart.products) {
        const product = await this.productsRepository.getProductById(item.product._id);
        
        if (product.stock >= item.quantity) {
          const subtotal = product.price * item.quantity;
          totalAmount += subtotal;
          purchasedProducts.push({
            product: product._id,
            quantity: item.quantity,
            price: product.price,
            subtotal
          });

          await this.productsRepository.updateStock(
            product._id, 
            product.stock - item.quantity
          );
        } else {
          unprocessedProducts.push({
            product: product._id,
            requested: item.quantity,
            available: product.stock
          });
        }
      }

      if (purchasedProducts.length === 0) {
        throw new Error('No hay productos disponibles para procesar la compra');
      }

      const ticketData = {
        code: this.generateTicketCode(),
        purchase_datetime: new Date(),
        amount: totalAmount,
        purchaser: purchaserId,
        products: purchasedProducts
      };

      const ticket = await this.ticketsRepository.createTicket(ticketData);

      if (unprocessedProducts.length > 0) {
        await this.cartsRepository.updateCart(cartId, {
          products: unprocessedProducts.map(item => ({
            product: item.product,
            quantity: item.requested
          }))
        });
      } else {
        await this.cartsRepository.clearCart(cartId);
      }

      await this.emailService.sendPurchaseConfirmation(purchaser.email, ticket);

      return {
        ticket,
        unprocessedProducts: unprocessedProducts.length > 0 ? unprocessedProducts : null
      };
    } catch (error) {
      throw error;
    }
  }

  async getTicketById(id) {
    try {
      const ticket = await this.ticketsRepository.getTicketById(id);
      if (!ticket) {
        throw new Error('Ticket no encontrado');
      }
      return ticket;
    } catch (error) {
      throw error;
    }
  }

  async getTicketsByUser(userId) {
    try {
      return await this.ticketsRepository.getTicketsByUser(userId);
    } catch (error) {
      throw error;
    }
  }
}