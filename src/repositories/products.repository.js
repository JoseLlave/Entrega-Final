import { ProductsDAO } from '../dao/products.dao.js';

export class ProductsRepository {
  constructor() {
    this.productsDAO = new ProductsDAO();
  }

  async createProduct(productData) {
    try {
      return await this.productsDAO.createProduct(productData);
    } catch (error) {
      throw error;
    }
  }

  async getProductById(id) {
    try {
      return await this.productsDAO.getProductById(id);
    } catch (error) {
      throw error;
    }
  }

  async getAllProducts(filter = {}) {
    try {
      return await this.productsDAO.getAllProducts(filter);
    } catch (error) {
      throw error;
    }
  }

  async updateProduct(id, updateData) {
    try {
      return await this.productsDAO.updateProduct(id, updateData);
    } catch (error) {
      throw error;
    }
  }

  async deleteProduct(id) {
    try {
      return await this.productsDAO.deleteProduct(id);
    } catch (error) {
      throw error;
    }
  }

  async updateStock(id, newStock) {
    try {
      return await this.productsDAO.updateProductStock(id, newStock);
    } catch (error) {
      throw error;
    }
  }
}