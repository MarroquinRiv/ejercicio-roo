const express = require('express');
const proveedorController = require('../controllers/proveedor');
const { authenticate } = require('../middleware/auth');
const { isAdmin } = require('../middleware/admin');

const router = express.Router();

/**
 * GET /proveedores
 * Get all suppliers with pagination
 */
router.get('/', proveedorController.getAllSuppliers);

/**
 * GET /proveedores/:id
 * Get supplier by ID
 */
router.get('/:id', proveedorController.getSupplierById);

/**
 * POST /proveedores
 * Create a new supplier (admin only)
 */
router.post('/', 
  authenticate, 
  isAdmin, 
  proveedorController.createSupplier
);

/**
 * PUT /proveedores/:id
 * Update supplier by ID (admin only)
 */
router.put('/:id', 
  authenticate, 
  isAdmin, 
  proveedorController.updateSupplier
);

/**
 * DELETE /proveedores/:id
 * Delete supplier by ID (admin only)
 */
router.delete('/:id', 
  authenticate, 
  isAdmin, 
  proveedorController.deleteSupplier
);

module.exports = router;