const express = require('express');
const movimientoController = require('../controllers/movimiento');
const { authenticate } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

const router = express.Router();

/**
 * GET /movimientos
 * Get all inventory movements with pagination and filters
 */
router.get('/', movimientoController.getAllMovements);

/**
 * GET /movimientos/:id
 * Get inventory movement by ID
 */
router.get('/:id', movimientoController.getMovementById);

/**
 * POST /movimientos
 * Create a new inventory movement (admin only)
 */
router.post('/', 
  authenticate, 
  isAdmin, 
  movimientoController.createMovement
);

/**
 * PUT /movimientos/:id
 * Update inventory movement by ID (admin only)
 */
router.put('/:id', 
  authenticate, 
  isAdmin, 
  movimientoController.updateMovement
);

/**
 * DELETE /movimientos/:id
 * Delete inventory movement by ID (admin only)
 */
router.delete('/:id', 
  authenticate, 
  isAdmin, 
  movimientoController.deleteMovement
);

module.exports = router;