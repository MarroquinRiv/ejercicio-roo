const jwt = require('jsonwebtoken');
const { environment } = require('../config/environment');

/**
 * Generate a JWT token for a user
 * @param {Object} user - The user object containing id and role
 * @returns {string} - The generated JWT token
 */
const generateToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    rol: user.rol
  };
  
  const options = {
    expiresIn: environment.jwtExpiresIn
  };
  
  return jwt.sign(payload, environment.jwtSecret, options);
};

/**
 * Verify a JWT token
 * @param {string} token - The JWT token to verify
 * @returns {Object} - The decoded token payload
 */
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, environment.jwtSecret);
    return decoded;
  } catch (error) {
    throw new Error('Invalid token');
  }
};

module.exports = {
  generateToken,
  verifyToken
};