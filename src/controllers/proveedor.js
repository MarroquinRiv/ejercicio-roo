const { body, validationResult } = require('express-validator');
const { ValidationError } = require('../errors/customErrors');
const proveedorModel = require('../models/proveedor');

/**
 * Validation rules for supplier operations
 */
const validateSupplier = [
  body('nombre').notEmpty().withMessage('Supplier name is required'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('telefono').optional().isString().withMessage('Phone must be a string'),
  body('direccion').optional().isString().withMessage('Address must be a string')
];

/**
 * Get all suppliers
 * GET /proveedores
 */
const getAllSuppliers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const result = await proveedorModel.getAllSuppliers({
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
 * Get supplier by ID
 * GET /proveedores/:id
 */
const getSupplierById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid supplier ID is required' }
      ]);
      return next(validationError);
    }
    
    const supplier = await proveedorModel.getSupplierById(id);
    
    res.json({
      success: true,
      data: supplier
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new supplier
 * POST /proveedores
 */
const createSupplier = [
  validateSupplier,
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const supplier = await proveedorModel.createSupplier(req.body);
      
      res.status(201).json({
        success: true,
        message: 'Supplier created successfully',
        data: supplier
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Update supplier by ID
 * PUT /proveedores/:id
 */
const updateSupplier = [
  validateSupplier,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Validate ID is a number
      if (!id || isNaN(id)) {
        const validationError = new ValidationError('Validation failed', [
          { field: 'id', message: 'Valid supplier ID is required' }
        ]);
        return next(validationError);
      }
      
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const supplier = await proveedorModel.updateSupplier(id, req.body);
      
      res.json({
        success: true,
        message: 'Supplier updated successfully',
        data: supplier
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Delete supplier by ID
 * DELETE /proveedores/:id
 */
const deleteSupplier = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid supplier ID is required' }
      ]);
      return next(validationError);
    }
    
    await proveedorModel.deleteSupplier(id);
    
    res.json({
      success: true,
      message: 'Supplier deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier
};