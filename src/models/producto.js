const supabase = require('../config/database');
const { DatabaseError, NotFoundError } = require('../errors/customErrors');

/**
 * Get all products
 * @param {Object} options - Query options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Number of items per page
 * @param {string} options.search - Search term
 * @param {number} options.categoria_id - Filter by category ID
 * @param {boolean} options.activo - Filter by active status
 * @returns {Promise<Object>} - Products and pagination info
 */
const getAllProducts = async (options = {}) => {
  try {
    const { page = 1, limit = 10, search, categoria_id, activo } = options;
    const offset = (page - 1) * limit;

    // Build query
    let query = supabase
      .from('productos')
      .select(`
        *,
        categoria:categoria_id (id, nombre)
      `);

    // Add search filter
    if (search) {
      query = query.or(`nombre.ilike.%${search}%,descripcion.ilike.%${search}%`);
    }

    // Add category filter
    if (categoria_id) {
      query = query.eq('categoria_id', categoria_id);
    }

    // Add active filter
    if (activo !== undefined) {
      query = query.eq('activo', activo);
    }

    // Get total count
    const countQuery = query.clone();
    const { count, error: countError } = await countQuery.select('*', { count: 'exact', head: true });

    if (countError) {
      throw new DatabaseError('Error fetching products count');
    }

    // Get products with pagination
    const { data: products, error } = await query
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) {
      throw new DatabaseError('Error fetching products');
    }

    return {
      data: products,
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
 * Get product by ID
 * @param {number} id - Product ID
 * @returns {Promise<Object>} - Product data
 */
const getProductById = async (id) => {
  try {
    const { data: product, error } = await supabase
      .from('productos')
      .select(`
        *,
        categoria:categoria_id (id, nombre)
      `)
      .eq('id', id)
      .single();

    if (error) {
      throw new DatabaseError('Error fetching product');
    }

    if (!product) {
      throw new NotFoundError('Product not found');
    }

    return product;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new product
 * @param {Object} productData - Product data
 * @returns {Promise<Object>} - Created product
 */
const createProduct = async (productData) => {
  try {
    const { data: product, error } = await supabase
      .from('productos')
      .insert([productData])
      .select(`
        *,
        categoria:categoria_id (id, nombre)
      `)
      .single();

    if (error) {
      throw new DatabaseError('Error creating product');
    }

    return product;
  } catch (error) {
    throw error;
  }
};

/**
 * Update product by ID
 * @param {number} id - Product ID
 * @param {Object} productData - Product data to update
 * @returns {Promise<Object>} - Updated product
 */
const updateProduct = async (id, productData) => {
  try {
    const { data: product, error } = await supabase
      .from('productos')
      .update(productData)
      .eq('id', id)
      .select(`
        *,
        categoria:categoria_id (id, nombre)
      `)
      .single();

    if (error) {
      throw new DatabaseError('Error updating product');
    }

    if (!product) {
      throw new NotFoundError('Product not found');
    }

    return product;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete product by ID
 * @param {number} id - Product ID
 * @returns {Promise<boolean>} - Success status
 */
const deleteProduct = async (id) => {
  try {
    const { data, error } = await supabase
      .from('productos')
      .delete()
      .eq('id', id);

    if (error) {
      throw new DatabaseError('Error deleting product');
    }

    if (data.length === 0) {
      throw new NotFoundError('Product not found');
    }

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {
 getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};