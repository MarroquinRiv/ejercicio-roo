const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Load environment variables
dotenv.config();

// Import environment configuration
const { validateEnvironment } = require('./config/environment');

// Import middleware
const { errorHandler } = require('./middleware/error');

// Import routes
const authRoutes = require('./routes/auth');
const categoriaRoutes = require('./routes/categoria');
const proveedorRoutes = require('./routes/proveedor');
const productoRoutes = require('./routes/producto');
const movimientoRoutes = require('./routes/movimiento');
const usuarioRoutes = require('./routes/usuario');

// Validate environment variables
try {
  validateEnvironment();
  console.log('Environment variables validated successfully');
} catch (error) {
  console.error('Environment validation failed:', error.message);
  process.exit(1);
}

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Cross-origin resource sharing
app.use(morgan('combined')); // Request logging
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Routes
app.use('/auth', authRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/proveedores', proveedorRoutes);
app.use('/productos', productoRoutes);
app.use('/movimientos', movimientoRoutes);
app.use('/usuarios', usuarioRoutes);

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ 
    message: 'Supabase Inventory Backend API', 
    version: '1.0.0' 
  });
});

// Global error handling middleware
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;