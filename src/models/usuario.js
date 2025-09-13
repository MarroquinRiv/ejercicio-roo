const supabase = require('../config/database');
const { DatabaseError, NotFoundError } = require('../errors/customErrors');

/**
 * Get all users
 * @param {Object} options - Query options
 * @param {number} options.page - Page number
 * @param {number} options.limit - Number of items per page
 * @returns {Promise<Object>} - Users and pagination info
 */
const getAllUsers = async (options = {}) => {
  try {
    const { page = 1, limit = 10 } = options;
    const offset = (page - 1) * limit;

    // Get total count
    const { count, error: countError } = await supabase
      .from('usuarios')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      throw new DatabaseError('Error fetching users count');
    }

    // Get users with pagination (exclude password field)
    const { data: users, error } = await supabase
      .from('usuarios')
      .select('id, nombre, email, rol, created_at')
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) {
      throw new DatabaseError('Error fetching users');
    }

    return {
      data: users,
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
 * Get user by ID
 * @param {number} id - User ID
 * @returns {Promise<Object>} - User data (without password)
 */
const getUserById = async (id) => {
  try {
    const { data: user, error } = await supabase
      .from('usuarios')
      .select('id, nombre, email, rol, created_at')
      .eq('id', id)
      .single();

    if (error) {
      throw new DatabaseError('Error fetching user');
    }

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new user
 * @param {Object} userData - User data (including password)
 * @returns {Promise<Object>} - Created user (without password)
 */
const createUser = async (userData) => {
  try {
    const { data: user, error } = await supabase
      .from('usuarios')
      .insert([userData])
      .select('id, nombre, email, rol, created_at')
      .single();

    if (error) {
      throw new DatabaseError('Error creating user');
    }

    return user;
  } catch (error) {
    throw error;
  }
};

/**
 * Update user by ID
 * @param {number} id - User ID
 * @param {Object} userData - User data to update (password is optional)
 * @returns {Promise<Object>} - Updated user (without password)
 */
const updateUser = async (id, userData) => {
  try {
    const { data: user, error } = await supabase
      .from('usuarios')
      .update(userData)
      .eq('id', id)
      .select('id, nombre, email, rol, created_at')
      .single();

    if (error) {
      throw new DatabaseError('Error updating user');
    }

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete user by ID
 * @param {number} id - User ID
 * @returns {Promise<boolean>} - Success status
 */
const deleteUser = async (id) => {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .delete()
      .eq('id', id);

    if (error) {
      throw new DatabaseError('Error deleting user');
    }

    if (data.length === 0) {
      throw new NotFoundError('User not found');
    }

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};