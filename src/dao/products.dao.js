import Product from '../models/product.model.js';

export class ProductsDAO {
  async createProduct(productData) {
    try {
      const product = new Product(productData);
      return await product.save();
    } catch (error) {
      throw new Error(`Error creating product: ${error.message}`);
    }
  }

  async getProductById(id) {
    try {
      return await Product.findById(id);
    } catch (error) {
      throw new Error(`Error finding product by id: ${error.message}`);
    }
  }

  async getAllProducts(filter = {}) {
    try {
      return await Product.find(filter);
    } catch (error) {
      throw new Error(`Error getting all products: ${error.message}`);
    }
  }

  async updateProduct(id, updateData) {
    try {
      return await Product.findByIdAndUpdate(id, updateData, { new: true });
    } catch (error) {
      throw new Error(`Error updating product: ${error.message}`);
    }
  }

  async deleteProduct(id) {
    try {
      return await Product.findByIdAndDelete(id);
    } catch (error) {
      throw new Error(`Error deleting product: ${error.message}`);
    }
  }

  async updateProductStock(id, newStock) {
    try {
      return await Product.findByIdAndUpdate(
        id, 
        { stock: newStock }, 
        { new: true }
      );
    } catch (error) {
      throw new Error(`Error updating product stock: ${error.message}`);
    }
  }
}