const supabase = require('../config/database');
const { DatabaseError, NotFoundError } = require('../errors/customErrors');

/**
 * Get all suppliers
 * @param {Object} options - Query options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Number of items per page
 * @returns {Promise<Object>} - Suppliers and pagination info
 */
const getAllSuppliers = async (options = {}) => {
  try {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    // Get total count
    const { count, error: countError } = await supabase
      .from('proveedores')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      throw new DatabaseError('Error fetching suppliers count');
    }

    // Get suppliers with pagination
    const { data: suppliers, error } = await supabase
      .from('proveedores')
      .select('*')
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) {
      throw new DatabaseError('Error fetching suppliers');
    }

    return {
      data: suppliers,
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
 * Get supplier by ID
 * @param {number} id - Supplier ID
 * @returns {Promise<Object>} - Supplier data
 */
const getSupplierById = async (id) => {
  try {
    const { data: supplier, error } = await supabase
      .from('proveedores')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new DatabaseError('Error fetching supplier');
    }

    if (!supplier) {
      throw new NotFoundError('Supplier not found');
    }

    return supplier;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new supplier
 * @param {Object} supplierData - Supplier data
 * @returns {Promise<Object>} - Created supplier
 */
const createSupplier = async (supplierData) => {
  try {
    const { data: supplier, error } = await supabase
      .from('proveedores')
      .insert([supplierData])
      .select()
      .single();

    if (error) {
      throw new DatabaseError('Error creating supplier');
    }

    return supplier;
  } catch (error) {
    throw error;
  }
};

/**
 * Update supplier by ID
 * @param {number} id - Supplier ID
 * @param {Object} supplierData - Supplier data to update
 * @returns {Promise<Object>} - Updated supplier
 */
const updateSupplier = async (id, supplierData) => {
  try {
    const { data: supplier, error } = await supabase
      .from('proveedores')
      .update(supplierData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new DatabaseError('Error updating supplier');
    }

    if (!supplier) {
      throw new NotFoundError('Supplier not found');
    }

    return supplier;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete supplier by ID
 * @param {number} id - Supplier ID
 * @returns {Promise<boolean>} - Success status
 */
const deleteSupplier = async (id) => {
  try {
    const { data, error } = await supabase
      .from('proveedores')
      .delete()
      .eq('id', id);

    if (error) {
      throw new DatabaseError('Error deleting supplier');
    }

    if (data.length === 0) {
      throw new NotFoundError('Supplier not found');
    }

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier
};