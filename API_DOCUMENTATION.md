# Supabase Inventory Backend API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication

All protected endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Register a new user
**POST** `/auth/register`

Registers a new user in the system.

**Request Body:**
```json
{
  "nombre": "string",
  "email": "string",
  "password": "string",
  "rol": "admin|editor|viewer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "number",
      "nombre": "string",
      "email": "string",
      "rol": "string",
      "created_at": "timestamp"
    }
  }
}
```

### Login
**POST** `/auth/login`

Authenticates a user and returns a JWT token.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "number",
      "nombre": "string",
      "email": "string",
      "rol": "string",
      "created_at": "timestamp"
    },
    "token": "string"
  }
}
```

## Categories

### Get all categories
**GET** `/categorias`

Retrieves a list of all categories with pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "nombre": "string",
      "descripcion": "string",
      "created_at": "timestamp"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "totalPages": "number"
  }
}
```

### Get category by ID
**GET** `/categorias/:id`

Retrieves a specific category by its ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "number",
    "nombre": "string",
    "descripcion": "string",
    "created_at": "timestamp"
  }
}
```

### Create a new category
**POST** `/categorias`

Creates a new category. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "descripcion": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "descripcion": "string",
    "created_at": "timestamp"
  }
}
```

### Update category
**PUT** `/categorias/:id`

Updates an existing category. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "descripcion": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Category updated successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "descripcion": "string",
    "created_at": "timestamp"
  }
}
```

### Delete category
**DELETE** `/categorias/:id`

Deletes a category. Requires admin privileges.

**Response:**
```json
{
  "success": true,
  "message": "Category deleted successfully"
}
```

## Suppliers

### Get all suppliers
**GET** `/proveedores`

Retrieves a list of all suppliers with pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "nombre": "string",
      "contacto": "string",
      "email": "string",
      "telefono": "string",
      "direccion": "string",
      "created_at": "timestamp"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "totalPages": "number"
  }
}
```

### Get supplier by ID
**GET** `/proveedores/:id`

Retrieves a specific supplier by its ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "number",
    "nombre": "string",
    "contacto": "string",
    "email": "string",
    "telefono": "string",
    "direccion": "string",
    "created_at": "timestamp"
  }
}
```

### Create a new supplier
**POST** `/proveedores`

Creates a new supplier. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "contacto": "string",
  "email": "string",
  "telefono": "string",
  "direccion": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Supplier created successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "contacto": "string",
    "email": "string",
    "telefono": "string",
    "direccion": "string",
    "created_at": "timestamp"
  }
}
```

### Update supplier
**PUT** `/proveedores/:id`

Updates an existing supplier. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "contacto": "string",
  "email": "string",
  "telefono": "string",
  "direccion": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Supplier updated successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "contacto": "string",
    "email": "string",
    "telefono": "string",
    "direccion": "string",
    "created_at": "timestamp"
  }
}
```

### Delete supplier
**DELETE** `/proveedores/:id`

Deletes a supplier. Requires admin privileges.

**Response:**
```json
{
  "success": true,
  "message": "Supplier deleted successfully"
}
```

## Products

### Get all products
**GET** `/productos`

Retrieves a list of all products with pagination and filtering.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term for name or description
- `categoria_id` (optional): Filter by category ID
- `activo` (optional): Filter by active status (true/false)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "nombre": "string",
      "descripcion": "string",
      "precio": "number",
      "stock_actual": "number",
      "stock_minimo": "number",
      "categoria_id": "number",
      "activo": "boolean",
      "created_at": "timestamp",
      "categoria": {
        "id": "number",
        "nombre": "string"
      }
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "totalPages": "number"
  }
}
```

### Get product by ID
**GET** `/productos/:id`

Retrieves a specific product by its ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "number",
    "nombre": "string",
    "descripcion": "string",
    "precio": "number",
    "stock_actual": "number",
    "stock_minimo": "number",
    "categoria_id": "number",
    "activo": "boolean",
    "created_at": "timestamp",
    "categoria": {
      "id": "number",
      "nombre": "string"
    }
  }
}
```

### Create a new product
**POST** `/productos`

Creates a new product. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "descripcion": "string",
  "precio": "number",
  "stock_actual": "number",
  "stock_minimo": "number",
  "categoria_id": "number",
  "activo": "boolean"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "descripcion": "string",
    "precio": "number",
    "stock_actual": "number",
    "stock_minimo": "number",
    "categoria_id": "number",
    "activo": "boolean",
    "created_at": "timestamp",
    "categoria": {
      "id": "number",
      "nombre": "string"
    }
  }
}
```

### Update product
**PUT** `/productos/:id`

Updates an existing product. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "descripcion": "string",
  "precio": "number",
  "stock_actual": "number",
  "stock_minimo": "number",
  "categoria_id": "number",
  "activo": "boolean"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "descripcion": "string",
    "precio": "number",
    "stock_actual": "number",
    "stock_minimo": "number",
    "categoria_id": "number",
    "activo": "boolean",
    "created_at": "timestamp",
    "categoria": {
      "id": "number",
      "nombre": "string"
    }
  }
}
```

### Delete product
**DELETE** `/productos/:id`

Deletes a product. Requires admin privileges.

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

## Inventory Movements

### Get all inventory movements
**GET** `/movimientos`

Retrieves a list of all inventory movements with pagination and filtering.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `tipo_movimiento` (optional): Filter by movement type (entrada/salida)
- `producto_id` (optional): Filter by product ID
- `proveedor_id` (optional): Filter by supplier ID

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "producto_id": "number",
      "tipo_movimiento": "string",
      "cantidad": "number",
      "precio_unitario": "number",
      "proveedor_id": "number",
      "motivo": "string",
      "fecha_movimiento": "timestamp",
      "created_at": "timestamp",
      "producto": {
        "id": "number",
        "nombre": "string"
      },
      "proveedor": {
        "id": "number",
        "nombre": "string"
      }
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "totalPages": "number"
  }
}
```

### Get inventory movement by ID
**GET** `/movimientos/:id`

Retrieves a specific inventory movement by its ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "number",
    "producto_id": "number",
    "tipo_movimiento": "string",
    "cantidad": "number",
    "precio_unitario": "number",
    "proveedor_id": "number",
    "motivo": "string",
    "fecha_movimiento": "timestamp",
    "created_at": "timestamp",
    "producto": {
      "id": "number",
      "nombre": "string"
    },
    "proveedor": {
      "id": "number",
      "nombre": "string"
    }
  }
}
```

### Create a new inventory movement
**POST** `/movimientos`

Creates a new inventory movement. Requires admin privileges.

**Request Body:**
```json
{
  "producto_id": "number",
  "tipo_movimiento": "entrada|salida",
  "cantidad": "number",
  "precio_unitario": "number",
  "proveedor_id": "number",
  "motivo": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Movement created successfully",
  "data": {
    "id": "number",
    "producto_id": "number",
    "tipo_movimiento": "string",
    "cantidad": "number",
    "precio_unitario": "number",
    "proveedor_id": "number",
    "motivo": "string",
    "fecha_movimiento": "timestamp",
    "created_at": "timestamp",
    "producto": {
      "id": "number",
      "nombre": "string"
    },
    "proveedor": {
      "id": "number",
      "nombre": "string"
    }
  }
}
```

### Update inventory movement
**PUT** `/movimientos/:id`

Updates an existing inventory movement. Requires admin privileges.

**Request Body:**
```json
{
  "producto_id": "number",
  "tipo_movimiento": "entrada|salida",
  "cantidad": "number",
  "precio_unitario": "number",
  "proveedor_id": "number",
  "motivo": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Movement updated successfully",
  "data": {
    "id": "number",
    "producto_id": "number",
    "tipo_movimiento": "string",
    "cantidad": "number",
    "precio_unitario": "number",
    "proveedor_id": "number",
    "motivo": "string",
    "fecha_movimiento": "timestamp",
    "created_at": "timestamp",
    "producto": {
      "id": "number",
      "nombre": "string"
    },
    "proveedor": {
      "id": "number",
      "nombre": "string"
    }
  }
}
```

### Delete inventory movement
**DELETE** `/movimientos/:id`

Deletes an inventory movement. Requires admin privileges.

**Response:**
```json
{
  "success": true,
  "message": "Movement deleted successfully"
}
```

## Users

### Get all users
**GET** `/usuarios`

Retrieves a list of all users with pagination. Requires admin privileges.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "number",
      "nombre": "string",
      "email": "string",
      "rol": "string",
      "created_at": "timestamp"
    }
  ],
  "pagination": {
    "page": "number",
    "limit": "number",
    "total": "number",
    "totalPages": "number"
  }
}
```

### Get user by ID
**GET** `/usuarios/:id`

Retrieves a specific user by its ID. Requires admin privileges.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "number",
    "nombre": "string",
    "email": "string",
    "rol": "string",
    "created_at": "timestamp"
  }
}
```

### Create a new user
**POST** `/usuarios`

Creates a new user. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "email": "string",
  "password": "string",
  "rol": "admin|editor|viewer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "email": "string",
    "rol": "string",
    "created_at": "timestamp"
  }
}
```

### Update user
**PUT** `/usuarios/:id`

Updates an existing user. Requires admin privileges.

**Request Body:**
```json
{
  "nombre": "string",
  "email": "string",
  "password": "string",
  "rol": "admin|editor|viewer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "number",
    "nombre": "string",
    "email": "string",
    "rol": "string",
    "created_at": "timestamp"
  }
}
```

### Delete user
**DELETE** `/usuarios/:id`

Deletes a user. Requires admin privileges.

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "error": {
    "code": "string",
    "message": "string",
    "details": [
      {
        "field": "string",
        "message": "string"
      }
    ]
  }
}
```

### Common Error Codes:
- `VALIDATION_ERROR`: Request validation failed
- `AUTHENTICATION_ERROR`: Invalid or missing authentication token
- `AUTHORIZATION_ERROR`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `CONFLICT_ERROR`: Resource conflict (e.g., duplicate email)
- `DATABASE_ERROR`: Database operation failed
- `INTERNAL_ERROR`: Unexpected server error