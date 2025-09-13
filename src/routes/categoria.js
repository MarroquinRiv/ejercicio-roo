const express = require('express');
const categoriaController = require('../controllers/categoria');
const { authenticate } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

const router = express.Router();

/**
 * GET /categorias
 * Get all categories with pagination
 */
router.get('/', categoriaController.getAllCategories);

/**
 * GET /categorias/:id
 * Get category by ID
 */
router.get('/:id', categoriaController.getCategoryById);

/**
 * POST /categorias
 * Create a new category (admin only)
 */
router.post('/', 
 authenticate, 
  isAdmin, 
  categoriaController.createCategory
);

/**
 * PUT /categorias/:id
 * Update category by ID (admin only)
 */
router.put('/:id', 
  authenticate, 
  isAdmin, 
  categoriaController.updateCategory
);

/**
 * DELETE /categorias/:id
 * Delete category by ID (admin only)
 */
router.delete('/:id', 
  authenticate, 
  isAdmin, 
  categoriaController.deleteCategory
);

module.exports = router;