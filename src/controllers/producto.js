const { body, query, validationResult } = require('express-validator');
const { ValidationError } = require('../errors/customErrors');
const productoModel = require('../models/producto');

/**
 * Validation rules for product operations
 */
const validateProduct = [
  body('nombre').notEmpty().withMessage('Product name is required'),
  body('precio').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock_actual').isInt({ min: 0 }).withMessage('Current stock must be a non-negative integer'),
  body('stock_minimo').isInt({ min: 0 }).withMessage('Minimum stock must be a non-negative integer'),
  body('categoria_id').isInt({ min: 1 }).withMessage('Valid category ID is required'),
  body('activo').optional().isBoolean().withMessage('Active status must be boolean')
];

/**
 * Get all products
 * GET /productos
 */
const getAllProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, categoria_id, activo } = req.query;
    
    const result = await productoModel.getAllProducts({
      page: parseInt(page),
      limit: parseInt(limit),
      search,
      categoria_id: categoria_id ? parseInt(categoria_id) : undefined,
      activo: activo !== undefined ? activo === 'true' : undefined
    });
    
    res.json({
      success: true,
      data: result.data,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
 }
};

/**
 * Get product by ID
 * GET /productos/:id
 */
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid product ID is required' }
      ]);
      return next(validationError);
    }
    
    const product = await productoModel.getProductById(id);
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new product
 * POST /productos
 */
const createProduct = [
  validateProduct,
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const product = await productoModel.createProduct(req.body);
      
      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: product
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Update product by ID
 * PUT /productos/:id
 */
const updateProduct = [
  validateProduct,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Validate ID is a number
      if (!id || isNaN(id)) {
        const validationError = new ValidationError('Validation failed', [
          { field: 'id', message: 'Valid product ID is required' }
        ]);
        return next(validationError);
      }
      
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const product = await productoModel.updateProduct(id, req.body);
      
      res.json({
        success: true,
        message: 'Product updated successfully',
        data: product
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Delete product by ID
 * DELETE /productos/:id
 */
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid product ID is required' }
      ]);
      return next(validationError);
    }
    
    await productoModel.deleteProduct(id);
    
    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};