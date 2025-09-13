const { body, validationResult } = require('express-validator');
const { ValidationError } = require('../errors/customErrors');
const categoriaModel = require('../models/categoria');

/**
 * Validation rules for category operations
 */
const validateCategory = [
  body('nombre').notEmpty().withMessage('Category name is required'),
  body('descripcion').optional().isString().withMessage('Description must be a string')
];

/**
 * Get all categories
 * GET /categorias
 */
const getAllCategories = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const result = await categoriaModel.getAllCategories({
      page: parseInt(page),
      limit: parseInt(limit)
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
 * Get category by ID
 * GET /categorias/:id
 */
const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid category ID is required' }
      ]);
      return next(validationError);
    }
    
    const category = await categoriaModel.getCategoryById(id);
    
    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new category
 * POST /categorias
 */
const createCategory = [
  validateCategory,
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const category = await categoriaModel.createCategory(req.body);
      
      res.status(201).json({
        success: true,
        message: 'Category created successfully',
        data: category
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Update category by ID
 * PUT /categorias/:id
 */
const updateCategory = [
  validateCategory,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Validate ID is a number
      if (!id || isNaN(id)) {
        const validationError = new ValidationError('Validation failed', [
          { field: 'id', message: 'Valid category ID is required' }
        ]);
        return next(validationError);
      }
      
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const category = await categoriaModel.updateCategory(id, req.body);
      
      res.json({
        success: true,
        message: 'Category updated successfully',
        data: category
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Delete category by ID
 * DELETE /categorias/:id
 */
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid category ID is required' }
      ]);
      return next(validationError);
    }
    
    await categoriaModel.deleteCategory(id);
    
    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};