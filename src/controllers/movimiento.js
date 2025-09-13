const { body, query, validationResult } = require('express-validator');
const { ValidationError } = require('../errors/customErrors');
const movimientoModel = require('../models/movimiento');

/**
 * Validation rules for movement operations
 */
const validateMovement = [
  body('producto_id').isInt({ min: 1 }).withMessage('Valid product ID is required'),
  body('tipo_movimiento').isIn(['entrada', 'salida']).withMessage('Movement type must be entrada or salida'),
  body('cantidad').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  body('precio_unitario').optional().isFloat({ min: 0 }).withMessage('Unit price must be a positive number'),
  body('proveedor_id').optional().isInt({ min: 1 }).withMessage('Valid supplier ID is required'),
  body('motivo').optional().isString().withMessage('Reason must be a string')
];

/**
 * Get all inventory movements
 * GET /movimientos
 */
const getAllMovements = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, tipo_movimiento, producto_id, proveedor_id } = req.query;
    
    const result = await movimientoModel.getAllMovements({
      page: parseInt(page),
      limit: parseInt(limit),
      tipo_movimiento,
      producto_id: producto_id ? parseInt(producto_id) : undefined,
      proveedor_id: proveedor_id ? parseInt(proveedor_id) : undefined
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
 * Get inventory movement by ID
 * GET /movimientos/:id
 */
const getMovementById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid movement ID is required' }
      ]);
      return next(validationError);
    }
    
    const movement = await movimientoModel.getMovementById(id);
    
    res.json({
      success: true,
      data: movement
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new inventory movement
 * POST /movimientos
 */
const createMovement = [
  validateMovement,
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const movement = await movimientoModel.createMovement(req.body);
      
      res.status(201).json({
        success: true,
        message: 'Movement created successfully',
        data: movement
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Update inventory movement by ID
 * PUT /movimientos/:id
 */
const updateMovement = [
  validateMovement,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Validate ID is a number
      if (!id || isNaN(id)) {
        const validationError = new ValidationError('Validation failed', [
          { field: 'id', message: 'Valid movement ID is required' }
        ]);
        return next(validationError);
      }
      
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      const movement = await movimientoModel.updateMovement(id, req.body);
      
      res.json({
        success: true,
        message: 'Movement updated successfully',
        data: movement
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Delete inventory movement by ID
 * DELETE /movimientos/:id
 */
const deleteMovement = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid movement ID is required' }
      ]);
      return next(validationError);
    }
    
    await movimientoModel.deleteMovement(id);
    
    res.json({
      success: true,
      message: 'Movement deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllMovements,
  getMovementById,
  createMovement,
  updateMovement,
  deleteMovement
};