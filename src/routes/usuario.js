const express = require('express');
const usuarioController = require('../controllers/usuario');
const { authenticate } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

const router = express.Router();

/**
 * GET /usuarios
 * Get all users with pagination (admin only)
 */
router.get('/', 
  authenticate, 
  isAdmin, 
  usuarioController.getAllUsers
);

/**
 * GET /usuarios/:id
 * Get user by ID (admin only)
 */
router.get('/:id', 
  authenticate, 
  isAdmin, 
  usuarioController.getUserById
);

/**
 * POST /usuarios
 * Create a new user (admin only)
 */
router.post('/', 
  authenticate, 
  isAdmin, 
  usuarioController.createUser
);

/**
 * PUT /usuarios/:id
 * Update user by ID (admin only)
 */
router.put('/:id', 
  authenticate, 
  isAdmin, 
  usuarioController.updateUser
);

/**
 * DELETE /usuarios/:id
 * Delete user by ID (admin only)
 */
router.delete('/:id', 
  authenticate, 
  isAdmin, 
  usuarioController.deleteUser
);

module.exports = router;