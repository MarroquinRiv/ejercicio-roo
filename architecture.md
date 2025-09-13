# Supabase Backend Architecture

## System Overview

```mermaid
graph TD
    A[Client Applications] --> B[Express.js API Server]
    B --> C[Authentication Middleware]
    B --> D[Authorization Middleware]
    B --> E[Validation Middleware]
    B --> F[Error Handling Middleware]
    
    C --> G[JWT Validation]
    D --> H[Role-based Access Control]
    H --> I[Admin Check]
    
    B --> J[Controllers]
    J --> K[Models]
    K --> L[Supabase Client]
    L --> M[(Supabase Database)]
    
    B --> N[Logging Middleware]
    N --> O[Action Logging]
    
    subgraph "Security Layer"
        C
        D
        E
        F
    end
    
    subgraph "Business Logic"
        J
        K
    end
    
    subgraph "Data Layer"
        L
        M
    end
```

## Project Structure

```
src/
├── config/
│   ├── database.js          # Supabase client configuration
│   └── environment.js       # Environment variables
├── middleware/
│   ├── auth.js              # JWT authentication
│   ├── admin.js             # Admin role check
│   ├── validation.js        # Input validation
│   └── error.js             # Error handling
├── models/
│   ├── categoria.js         # Categoria database operations
│   ├── proveedor.js         # Proveedor database operations
│   ├── producto.js          # Producto database operations
│   ├── movimiento.js        # Movimiento database operations
│   └── usuario.js           # Usuario database operations
├── controllers/
│   ├── auth.js              # Authentication controller
│   ├── categoria.js         # Categoria controller
│   ├── proveedor.js         # Proveedor controller
│   ├── producto.js          # Producto controller
│   ├── movimiento.js        # Movimiento controller
│   └── usuario.js           # Usuario controller
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── categoria.js         # Categoria routes
│   ├── proveedor.js         # Proveedor routes
│   ├── producto.js          # Producto routes
│   ├── movimiento.js        # Movimiento routes
│   └── usuario.js           # Usuario routes
├── utils/
│   ├── password.js          # Password hashing utilities
│   └── logger.js            # Logging utilities
├── validators/
│   ├── categoria.js         # Categoria validation rules
│   ├── proveedor.js         # Proveedor validation rules
│   ├── producto.js          # Producto validation rules
│   ├── movimiento.js        # Movimiento validation rules
│   └── usuario.js           # Usuario validation rules
├── errors/
│   ├── customErrors.js      # Custom error classes
│   └── errorCodes.js        # Error code definitions
└── server.js                # Main server entry point
```

## Database Schema

### categorias
```sql
CREATE TABLE categorias (
    id BIGSERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### proveedores
```sql
CREATE TABLE proveedores (
    id BIGSERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    contacto TEXT,
    email TEXT,
    telefono TEXT,
    direccion TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### productos
```sql
CREATE TABLE productos (
    id BIGSERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    precio NUMERIC(10,2) NOT NULL,
    stock_actual INTEGER NOT NULL DEFAULT 0,
    stock_minimo INTEGER NOT NULL DEFAULT 1,
    categoria_id BIGINT NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
    activo BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### movimientos_inventario
```sql
CREATE TABLE movimientos_inventario (
    id BIGSERIAL PRIMARY KEY,
    producto_id BIGINT NOT NULL REFERENCES productos(id) ON DELETE RESTRICT,
    tipo_movimiento TEXT NOT NULL CHECK (tipo_movimiento IN ('entrada', 'salida')),
    cantidad INTEGER NOT NULL,
    precio_unitario NUMERIC(10,2),
    proveedor_id BIGINT REFERENCES proveedores(id),
    motivo TEXT,
    fecha_movimiento TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### usuarios
```sql
CREATE TABLE usuarios (
    id BIGSERIAL PRIMARY KEY,
    nombre TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    rol TEXT NOT NULL CHECK (rol IN ('admin', 'editor', 'viewer')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Categorias
- `GET /categorias` - List all categories
- `GET /categorias/:id` - Get category by ID
- `POST /categorias` - Create new category
- `PUT /categorias/:id` - Update category
- `DELETE /categorias/:id` - Delete category

### Proveedores
- `GET /proveedores` - List all suppliers
- `GET /proveedores/:id` - Get supplier by ID
- `POST /proveedores` - Create new supplier
- `PUT /proveedores/:id` - Update supplier
- `DELETE /proveedores/:id` - Delete supplier

### Productos
- `GET /productos` - List all products
- `GET /productos/:id` - Get product by ID
- `POST /productos` - Create new product
- `PUT /productos/:id` - Update product
- `DELETE /productos/:id` - Delete product

### Movimientos de Inventario
- `GET /movimientos` - List all inventory movements
- `GET /movimientos/:id` - Get inventory movement by ID
- `POST /movimientos` - Create new inventory movement
- `PUT /movimientos/:id` - Update inventory movement
- `DELETE /movimientos/:id` - Delete inventory movement

### Usuarios
- `GET /usuarios` - List all users (admin only)
- `GET /usuarios/:id` - Get user by ID (admin only)
- `POST /usuarios` - Create new user (admin only)
- `PUT /usuarios/:id` - Update user (admin only)
- `DELETE /usuarios/:id` - Delete user (admin only)

## Security Features

1. **Password Security**
   - bcryptjs for password hashing
   - Salt rounds configuration
   - Secure password comparison

2. **Authentication**
   - JWT token generation
   - Token expiration
   - Refresh token mechanism

3. **Authorization**
   - Role-based access control
   - Admin-only endpoints
   - Resource ownership checks

4. **Input Validation**
   - express-validator for request validation
   - Sanitization of input data
   - Error handling for validation failures

5. **Data Protection**
   - Password field exclusion from responses
   - Environment variable configuration
   - Secure HTTP headers

## Optional Features

1. **Pagination**
   - Page-based pagination
   - Limit and offset parameters
   - Total count in responses

2. **Filtering**
   - Query parameter filtering
   - Search functionality
   - Date range filtering

3. **Soft Delete**
   - Deleted flag for records
   - Admin-only physical deletion
   - Restore functionality

4. **Audit Logging**
   - User action tracking
   - Timestamp recording
   - IP address logging