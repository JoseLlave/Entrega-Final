import Cart from '../models/cart.model.js';

export class CartsDAO {
  async createCart() {
    try {
      const cart = new Cart({ products: [] });
      return await cart.save();
    } catch (error) {
      throw new Error(`Error creating cart: ${error.message}`);
    }
  }

  async getCartById(id) {
    try {
      return await Cart.findById(id).populate('products.product');
    } catch (error) {
      throw new Error(`Error finding cart by id: ${error.message}`);
    }
  }

  async updateCart(id, updateData) {
    try {
      return await Cart.findByIdAndUpdate(id, updateData, { new: true });
    } catch (error) {
      throw new Error(`Error updating cart: ${error.message}`);
    }
  }

  async deleteCart(id) {
    try {
      return await Cart.findByIdAndDelete(id);
    } catch (error) {
      throw new Error(`Error deleting cart: ${error.message}`);
    }
  }

  async clearCart(id) {
    try {
      return await Cart.findByIdAndUpdate(
        id, 
        { products: [] }, 
        { new: true }
      );
    } catch (error) {
      throw new Error(`Error clearing cart: ${error.message}`);
    }
  }
}