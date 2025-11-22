import { ProductsService } from '../services/products.service.js';

export class ProductsController {
  constructor() {
    this.productsService = new ProductsService();
  }

  createProduct = async (req, res) => {
    try {
      const productData = req.body;
      
      const product = await this.productsService.createProduct(productData);
      
      res.status(201).json({
        message: 'Producto creado exitosamente',
        product
      });
    } catch (error) {
      if (error.message.includes('requerido') || error.message.includes('ya existe')) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  getProductById = async (req, res) => {
    try {
      const { id } = req.params;
      
      const product = await this.productsService.getProductById(id);
      
      res.json({ product });
    } catch (error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  getAllProducts = async (req, res) => {
    try {
      const { category, limit = 10, page = 1, sort } = req.query;
      
      const filter = {};
      if (category) filter.category = category;

      const options = {
        limit: parseInt(limit),
        page: parseInt(page),
        sort: sort ? { price: sort === 'asc' ? 1 : -1 } : {}
      };

      const products = await this.productsService.getAllProducts(filter);
      const startIndex = (options.page - 1) * options.limit;
      const endIndex = startIndex + options.limit;
      const paginatedProducts = products.slice(startIndex, endIndex);
      
      res.json({
        products: paginatedProducts,
        pagination: {
          page: options.page,
          limit: options.limit,
          total: products.length,
          totalPages: Math.ceil(products.length / options.limit),
          hasNextPage: endIndex < products.length,
          hasPrevPage: startIndex > 0
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

  updateProduct = async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const product = await this.productsService.updateProduct(id, updateData);
      
      res.json({
        message: 'Producto actualizado exitosamente',
        product
      });
    } catch (error) {
      if (error.message.includes('no encontrado') || error.message.includes('ya existe')) {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };

  deleteProduct = async (req, res) => {
    try {
      const { id } = req.params;
      
      await this.productsService.deleteProduct(id);
      
      res.json({ message: 'Producto eliminado exitosamente' });
    } catch (error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  };
}