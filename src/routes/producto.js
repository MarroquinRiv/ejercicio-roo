const express = require('express');
const productoController = require('../controllers/producto');
const { authenticate } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

const router = express.Router();

/**
 * GET /productos
 * Get all products with pagination and filters
 */
router.get('/', productoController.getAllProducts);

/**
 * GET /productos/:id
 * Get product by ID
 */
router.get('/:id', productoController.getProductById);

/**
 * POST /productos
 * Create a new product (admin only)
 */
router.post('/', 
  authenticate, 
  isAdmin, 
  productoController.createProduct
);

/**
 * PUT /productos/:id
 * Update product by ID (admin only)
 */
router.put('/:id', 
  authenticate, 
  isAdmin, 
  productoController.updateProduct
);

/**
 * DELETE /productos/:id
 * Delete product by ID (admin only)
 */
router.delete('/:id', 
  authenticate, 
  isAdmin, 
  productoController.deleteProduct
);

module.exports = router;