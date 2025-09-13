# Supabase Inventory Backend

A complete backend API for inventory management built with Node.js, Express, and Supabase.

## Features

- Complete CRUD operations for inventory management
- User authentication with JWT
- Role-based authorization (admin, editor, viewer)
- Password security with bcrypt hashing
- Input validation and error handling
- Pagination and filtering
- Security measures to protect sensitive data

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account and project

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd supabase-inventory-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example` and configure your environment variables:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your Supabase credentials and other configuration values.

## Database Setup

The backend uses the following tables:

1. `categorias` - Product categories
2. `proveedores` - Suppliers
3. `productos` - Products
4. `movimientos_inventario` - Inventory movements
5. `usuarios` - Users with role-based access

Run the SQL scripts in `src/database/migrations/` to create the tables in your Supabase database.

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Categories
- `GET /categorias` - Get all categories
- `GET /categorias/:id` - Get category by ID
- `POST /categorias` - Create a new category (admin only)
- `PUT /categorias/:id` - Update category by ID (admin only)
- `DELETE /categorias/:id` - Delete category by ID (admin only)

### Suppliers
- `GET /proveedores` - Get all suppliers
- `GET /proveedores/:id` - Get supplier by ID
- `POST /proveedores` - Create a new supplier (admin only)
- `PUT /proveedores/:id` - Update supplier by ID (admin only)
- `DELETE /proveedores/:id` - Delete supplier by ID (admin only)

### Products
- `GET /productos` - Get all products
- `GET /productos/:id` - Get product by ID
- `POST /productos` - Create a new product (admin only)
- `PUT /productos/:id` - Update product by ID (admin only)
- `DELETE /productos/:id` - Delete product by ID (admin only)

### Inventory Movements
- `GET /movimientos` - Get all inventory movements
- `GET /movimientos/:id` - Get inventory movement by ID
- `POST /movimientos` - Create a new inventory movement (admin only)
- `PUT /movimientos/:id` - Update inventory movement by ID (admin only)
- `DELETE /movimientos/:id` - Delete inventory movement by ID (admin only)

### Users
- `GET /usuarios` - Get all users (admin only)
- `GET /usuarios/:id` - Get user by ID (admin only)
- `POST /usuarios` - Create a new user (admin only)
- `PUT /usuarios/:id` - Update user by ID (admin only)
- `DELETE /usuarios/:id` - Delete user by ID (admin only)

## Roles and Permissions

- **Viewer**: Read-only access to all resources
- **Editor**: Read and write access to all resources except user management
- **Admin**: Full access including user management and deletion privileges

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Role-based access control
- Input validation and sanitization
- Protection against common web vulnerabilities

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_KEY` - Supabase anon key
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRES_IN` - JWT token expiration time
- `BCRYPT_SALT_ROUNDS` - Number of salt rounds for bcrypt

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.