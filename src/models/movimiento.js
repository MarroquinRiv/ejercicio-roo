const supabase = require('../config/database');
const { DatabaseError, NotFoundError } = require('../errors/customErrors');

/**
 * Get all inventory movements
 * @param {Object} options - Query options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Number of items per page
 * @param {string} options.tipo_movimiento - Filter by movement type (entrada/salida)
 * @param {number} options.producto_id - Filter by product ID
 * @param {number} options.proveedor_id - Filter by supplier ID
 * @returns {Promise<Object>} - Inventory movements and pagination info
 */
const getAllMovements = async (options = {}) => {
  try {
    const { page = 1, limit = 10, tipo_movimiento, producto_id, proveedor_id } = options;
    const offset = (page - 1) * limit;

    // Build query
    let query = supabase
      .from('movimientos_inventario')
      .select(`
        *,
        producto:producto_id (id, nombre),
        proveedor:proveedor_id (id, nombre)
      `);

    // Add movement type filter
    if (tipo_movimiento) {
      query = query.eq('tipo_movimiento', tipo_movimiento);
    }

    // Add product filter
    if (producto_id) {
      query = query.eq('producto_id', producto_id);
    }

    // Add supplier filter
    if (proveedor_id) {
      query = query.eq('proveedor_id', proveedor_id);
    }

    // Get total count
    const countQuery = query.clone();
    const { count, error: countError } = await countQuery.select('*', { count: 'exact', head: true });

    if (countError) {
      throw new DatabaseError('Error fetching movements count');
    }

    // Get movements with pagination
    const { data: movements, error } = await query
      .range(offset, offset + limit - 1)
      .order('fecha_movimiento', { ascending: false });

    if (error) {
      throw new DatabaseError('Error fetching movements');
    }

    return {
      data: movements,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        totalPages: Math.ceil(count / limit)
      }
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Get inventory movement by ID
 * @param {number} id - Movement ID
 * @returns {Promise<Object>} - Movement data
 */
const getMovementById = async (id) => {
  try {
    const { data: movement, error } = await supabase
      .from('movimientos_inventario')
      .select(`
        *,
        producto:producto_id (id, nombre),
        proveedor:proveedor_id (id, nombre)
      `)
      .eq('id', id)
      .single();

    if (error) {
      throw new DatabaseError('Error fetching movement');
    }

    if (!movement) {
      throw new NotFoundError('Movement not found');
    }

    return movement;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new inventory movement
 * @param {Object} movementData - Movement data
 * @returns {Promise<Object>} - Created movement
 */
const createMovement = async (movementData) => {
  try {
    // Start a transaction-like operation
    const { data: movement, error } = await supabase
      .from('movimientos_inventario')
      .insert([movementData])
      .select(`
        *,
        producto:producto_id (id, nombre),
        proveedor:proveedor_id (id, nombre)
      `)
      .single();

    if (error) {
      throw new DatabaseError('Error creating movement');
    }

    // Update product stock based on movement type
    if (movement.tipo_movimiento === 'entrada') {
      // Increase stock
      await supabase
        .from('productos')
        .update({ 
          stock_actual: supabase.rpc('stock_actual', { producto_id: movement.producto_id }) + movement.cantidad 
        })
        .eq('id', movement.producto_id);
    } else if (movement.tipo_movimiento === 'salida') {
      // Decrease stock
      await supabase
        .from('productos')
        .update({ 
          stock_actual: supabase.rpc('stock_actual', { producto_id: movement.producto_id }) - movement.cantidad 
        })
        .eq('id', movement.producto_id);
    }

    return movement;
  } catch (error) {
    throw error;
  }
};

/**
 * Update inventory movement by ID
 * @param {number} id - Movement ID
 * @param {Object} movementData - Movement data to update
 * @returns {Promise<Object>} - Updated movement
 */
const updateMovement = async (id, movementData) => {
  try {
    const { data: movement, error } = await supabase
      .from('movimientos_inventario')
      .update(movementData)
      .eq('id', id)
      .select(`
        *,
        producto:producto_id (id, nombre),
        proveedor:proveedor_id (id, nombre)
      `)
      .single();

    if (error) {
      throw new DatabaseError('Error updating movement');
    }

    if (!movement) {
      throw new NotFoundError('Movement not found');
    }

    return movement;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete inventory movement by ID
 * @param {number} id - Movement ID
 * @returns {Promise<boolean>} - Success status
 */
const deleteMovement = async (id) => {
  try {
    const { data, error } = await supabase
      .from('movimientos_inventario')
      .delete()
      .eq('id', id);

    if (error) {
      throw new DatabaseError('Error deleting movement');
    }

    if (data.length === 0) {
      throw new NotFoundError('Movement not found');
    }

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllMovements,
  getMovementById,
  createMovement,
  updateMovement,
  deleteMovement
};