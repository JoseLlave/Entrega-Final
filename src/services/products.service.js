import { ProductsRepository } from '../repositories/products.repository.js';

export class ProductsService {
  constructor() {
    this.productsRepository = new ProductsRepository();
  }

  async createProduct(productData) {
    try {
      const requiredFields = ['title', 'description', 'price', 'code', 'stock', 'category'];
      for (const field of requiredFields) {
        if (!productData[field]) {
          throw new Error(`El campo ${field} es requerido`);
        }
      }

      const existingProduct = await this.productsRepository.getAllProducts({ code: productData.code });
      if (existingProduct.length > 0) {
        throw new Error('El código del producto ya existe');
      }

      return await this.productsRepository.createProduct(productData);
    } catch (error) {
      throw error;
    }
  }

  async getProductById(id) {
    try {
      const product = await this.productsRepository.getProductById(id);
      if (!product) {
        throw new Error('Producto no encontrado');
      }
      return product;
    } catch (error) {
      throw error;
    }
  }

  async getAllProducts(filter = {}) {
    try {
      return await this.productsRepository.getAllProducts(filter);
    } catch (error) {
      throw error;
    }
  }

  async updateProduct(id, updateData) {
    try {
      const product = await this.productsRepository.getProductById(id);
      if (!product) {
        throw new Error('Producto no encontrado');
      }

      if (updateData.code && updateData.code !== product.code) {
        const existingProduct = await this.productsRepository.getAllProducts({ code: updateData.code });
        if (existingProduct.length > 0) {
          throw new Error('El código del producto ya existe');
        }
      }

      return await this.productsRepository.updateProduct(id, updateData);
    } catch (error) {
      throw error;
    }
  }

  async deleteProduct(id) {
    try {
      const product = await this.productsRepository.getProductById(id);
      if (!product) {
        throw new Error('Producto no encontrado');
      }

      return await this.productsRepository.deleteProduct(id);
    } catch (error) {
      throw error;
    }
  }

  async updateStock(id, newStock) {
    try {
      if (newStock < 0) {
        throw new Error('El stock no puede ser negativo');
      }

      return await this.productsRepository.updateStock(id, newStock);
    } catch (error) {
      throw error;
    }
  }
}