const express = require('express');
const { body, validationResult } = require('express-validator');
const { hashPassword, comparePasswords } = require('../utils/password');
const { generateToken } = require('../utils/jwt');
const supabase = require('../config/database');
const { ValidationError, AuthenticationError } = require('../errors/customErrors');

const router = express.Router();

/**
 * Register a new user
 * POST /auth/register
 */
router.post('/register', 
  // Validation middleware
  [
    body('nombre').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('rol').isIn(['admin', 'editor', 'viewer']).withMessage('Role must be admin, editor, or viewer')
  ],
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }

      const { nombre, email, password, rol } = req.body;

      // Check if user already exists
      const { data: existingUsers, error: fetchError } = await supabase
        .from('usuarios')
        .select('id')
        .eq('email', email)
        .limit(1);

      if (fetchError) {
        throw new Error('Error checking existing user');
      }

      if (existingUsers && existingUsers.length > 0) {
        const conflictError = new ValidationError('Email already exists', [
          { field: 'email', message: 'A user with this email already exists' }
        ]);
        return next(conflictError);
      }

      // Hash the password
      const hashedPassword = await hashPassword(password);

      // Create the user
      const { data: newUser, error: insertError } = await supabase
        .from('usuarios')
        .insert([
          {
            nombre,
            email,
            password: hashedPassword,
            rol
          }
        ])
        .select()
        .single();

      if (insertError) {
        throw new Error('Error creating user');
      }

      // Remove password from response
      const { password: _, ...userWithoutPassword } = newUser;

      // Return success response
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: userWithoutPassword
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Login user
 * POST /auth/login
 */
router.post('/login',
  // Validation middleware
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  async (req, res, next) => {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const validationError = new ValidationError('Validation failed', errors.array());
        return next(validationError);
      }

      const { email, password } = req.body;

      // Find user by email
      const { data: user, error: fetchError } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .limit(1)
        .single();

      if (fetchError || !user) {
        const authError = new AuthenticationError('Invalid credentials');
        return next(authError);
      }

      // Compare passwords
      const isPasswordValid = await comparePasswords(password, user.password);
      if (!isPasswordValid) {
        const authError = new AuthenticationError('Invalid credentials');
        return next(authError);
      }

      // Generate JWT token
      const token = generateToken(user);

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      // Return success response with token
      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: userWithoutPassword,
          token
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;