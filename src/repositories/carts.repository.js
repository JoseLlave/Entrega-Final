import { CartsDAO } from '../dao/carts.dao.js';

export class CartsRepository {
  constructor() {
    this.cartsDAO = new CartsDAO();
  }

  async createCart() {
    try {
      return await this.cartsDAO.createCart();
    } catch (error) {
      throw error;
    }
  }

  async getCartById(id) {
    try {
      return await this.cartsDAO.getCartById(id);
    } catch (error) {
      throw error;
    }
  }

  async updateCart(id, updateData) {
    try {
      return await this.cartsDAO.updateCart(id, updateData);
    } catch (error) {
      throw error;
    }
  }

  async clearCart(id) {
    try {
      return await this.cartsDAO.clearCart(id);
    } catch (error) {
      throw error;
    }
  }
}