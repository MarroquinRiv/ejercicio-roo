const supabase = require('../config/database');
const { DatabaseError, NotFoundError } = require('../errors/customErrors');

/**
 * Get all categories
 * @param {Object} options - Query options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Number of items per page
 * @returns {Promise<Object>} - Categories and pagination info
 */
const getAllCategories = async (options = {}) => {
  try {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    // Get total count
    const { count, error: countError } = await supabase
      .from('categorias')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      throw new DatabaseError('Error fetching categories count');
    }

    // Get categories with pagination
    const { data: categories, error } = await supabase
      .from('categorias')
      .select('*')
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) {
      throw new DatabaseError('Error fetching categories');
    }

    return {
      data: categories,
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
 * Get category by ID
 * @param {number} id - Category ID
 * @returns {Promise<Object>} - Category data
 */
const getCategoryById = async (id) => {
  try {
    const { data: category, error } = await supabase
      .from('categorias')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new DatabaseError('Error fetching category');
    }

    if (!category) {
      throw new NotFoundError('Category not found');
    }

    return category;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new category
 * @param {Object} categoryData - Category data
 * @returns {Promise<Object>} - Created category
 */
const createCategory = async (categoryData) => {
  try {
    const { data: category, error } = await supabase
      .from('categorias')
      .insert([categoryData])
      .select()
      .single();

    if (error) {
      throw new DatabaseError('Error creating category');
    }

    return category;
  } catch (error) {
    throw error;
  }
};

/**
 * Update category by ID
 * @param {number} id - Category ID
 * @param {Object} categoryData - Category data to update
 * @returns {Promise<Object>} - Updated category
 */
const updateCategory = async (id, categoryData) => {
  try {
    const { data: category, error } = await supabase
      .from('categorias')
      .update(categoryData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new DatabaseError('Error updating category');
    }

    if (!category) {
      throw new NotFoundError('Category not found');
    }

    return category;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete category by ID
 * @param {number} id - Category ID
 * @returns {Promise<boolean>} - Success status
 */
const deleteCategory = async (id) => {
  try {
    const { data, error } = await supabase
      .from('categorias')
      .delete()
      .eq('id', id);

    if (error) {
      throw new DatabaseError('Error deleting category');
    }

    if (data.length === 0) {
      throw new NotFoundError('Category not found');
    }

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {
 getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};