const { body, validationResult } = require('express-validator');
const { ValidationError } = require('../errors/customErrors');
const { hashPassword } = require('../utils/password');
const usuarioModel = require('../models/usuario');

/**
 * Validation rules for user operations
 */
const validateUser = [
  body('nombre').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('rol').isIn(['admin', 'editor', 'viewer']).withMessage('Role must be admin, editor, or viewer'),
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
];

/**
 * Get all users
 * GET /usuarios
 */
const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const result = await usuarioModel.getAllUsers({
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
 * Get user by ID
 * GET /usuarios/:id
 */
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid user ID is required' }
      ]);
      return next(validationError);
    }
    
    const user = await usuarioModel.getUserById(id);
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new user
 * POST /usuarios
 */
const createUser = [
  validateUser,
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      // Hash password if provided
      let userData = { ...req.body };
      if (userData.password) {
        userData.password = await hashPassword(userData.password);
      }
      
      const user = await usuarioModel.createUser(userData);
      
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Update user by ID
 * PUT /usuarios/:id
 */
const updateUser = [
  validateUser,
  async (req, res, next) => {
    try {
      const { id } = req.params;
      
      // Validate ID is a number
      if (!id || isNaN(id)) {
        const validationError = new ValidationError('Validation failed', [
          { field: 'id', message: 'Valid user ID is required' }
        ]);
        return next(validationError);
      }
      
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }
      
      // Hash password if provided
      let userData = { ...req.body };
      if (userData.password) {
        userData.password = await hashPassword(userData.password);
      }
      
      const user = await usuarioModel.updateUser(id, userData);
      
      res.json({
        success: true,
        message: 'User updated successfully',
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
];

/**
 * Delete user by ID
 * DELETE /usuarios/:id
 */
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Validate ID is a number
    if (!id || isNaN(id)) {
      const validationError = new ValidationError('Validation failed', [
        { field: 'id', message: 'Valid user ID is required' }
      ]);
      return next(validationError);
    }
    
    await usuarioModel.deleteUser(id);
    
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};