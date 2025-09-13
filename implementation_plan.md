# Implementation Plan for Supabase Backend

## 1. Project Setup and Dependencies

### Technologies Used
- Node.js with Express.js framework
- Supabase as the database (PostgreSQL)
- bcryptjs for password hashing
- jsonwebtoken for JWT implementation
- express-validator for input validation
- dotenv for environment variable management
- cors for cross-origin resource sharing
- helmet for security headers
- morgan for request logging

### Dependencies to Install
```json
{
  "dependencies": {
    "express": "^4.18.x",
    "supabase": "^1.0.x",
    "@supabase/supabase-js": "^2.0.x",
    "bcryptjs": "^2.4.x",
    "jsonwebtoken": "^9.0.x",
    "express-validator": "^7.0.x",
    "dotenv": "^16.0.x",
    "cors": "^2.8.x",
    "helmet": "^7.0.x",
    "morgan": "^1.10.x"
  },
  "devDependencies": {
    "nodemon": "^3.0.x",
    "eslint": "^8.0.x"
  }
}
```

## 2. Environment Configuration

### Environment Variables (.env)
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_DB_URL=postgresql://postgres.mbrwmntrrxcjssqwcfkz:[YOUR-PASSWORD]@aws-1-us-east-1.pooler.supabase.com:5432/postgres

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=24h

# Bcrypt Configuration
BCRYPT_SALT_ROUNDS=12

# Pagination Configuration
DEFAULT_PAGE_SIZE=10
MAX_PAGE_SIZE=100
```

## 3. Database Schema Implementation

### Table Creation Approach
1. Use Supabase SQL editor to create tables directly
2. Alternatively, create migration scripts for each table
3. Define proper relationships and constraints

### usuarios Table (Additional to provided schema)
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

## 4. Authentication System

### Password Hashing
- Use bcryptjs to hash passwords before storing
- Compare hashed passwords during login
- Configure salt rounds for security

### JWT Implementation
- Generate JWT tokens upon successful login
- Set appropriate expiration time
- Include user ID and role in token payload
- Validate tokens in protected routes

### Auth Routes
1. POST /auth/register
   - Validate input data
   - Check if email already exists
   - Hash password
   - Store user in database
   - Return success message (without password)

2. POST /auth/login
   - Validate input data
   - Find user by email
   - Compare passwords
   - Generate JWT token
   - Return token and user info (without password)

## 5. Authorization Middleware

### Authentication Middleware
- Extract JWT token from Authorization header
- Verify token validity
- Attach user info to request object
- Handle expired/invalid tokens

### Admin Middleware
- Check if authenticated user has 'admin' role
- Allow access only to admin users
- Return 403 Forbidden for non-admin users

## 6. CRUD Operations Implementation

### Generic CRUD Pattern
For each resource (categorias, proveedores, productos, movimientos_inventario, usuarios):

1. GET /resource
   - List all records
   - Implement pagination
   - Add filtering options
   - Sort by specified fields

2. GET /resource/:id
   - Get record by ID
   - Return 404 if not found

3. POST /resource
   - Create new record
   - Validate input data
   - Return created record

4. PUT /resource/:id
   - Update record by ID
   - Validate input data
   - Return updated record

5. DELETE /resource/:id
   - Delete record by ID
   - For non-admin users, implement soft delete
   - For admin users, allow hard delete

### Specific Implementation Details

#### categorias
- Simple CRUD operations
- Validate nombre is not empty
- Ensure unique nombre if required

#### proveedores
- Simple CRUD operations
- Validate nombre is not empty
- Email format validation

#### productos
- CRUD operations with foreign key to categorias
- Stock management
- Price validation (positive number with 2 decimals)
- Active/inactive status management

#### movimientos_inventario
- CRUD operations with foreign keys to productos and proveedores
- Type validation (entrada/salida only)
- Quantity validation (positive integer)
- Update producto stock when movement is created

#### usuarios
- Admin-only CRUD operations
- Password hashing on create/update
- Email uniqueness validation
- Role validation (admin, editor, viewer)

## 7. Input Validation

### Validation Strategy
- Use express-validator for all routes
- Define validation rules for each endpoint
- Sanitize input data
- Return detailed error messages

### Common Validation Rules
- Required fields
- Data type validation
- Length constraints
- Format validation (email, etc.)
- Custom validation for business rules

## 8. Error Handling

### Error Types
- ValidationError (400 Bad Request)
- AuthenticationError (401 Unauthorized)
- AuthorizationError (403 Forbidden)
- NotFoundError (404 Not Found)
- DatabaseError (500 Internal Server Error)
- ConflictError (409 Conflict)

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  }
}
```

## 9. Security Measures

### Password Protection
- Never include password field in API responses
- Use select queries that exclude password field
- Remove password from objects before sending responses

### Environment Variables
- Store all secrets in .env file
- Add .env to .gitignore
- Use different environment files for different deployments

### HTTP Security
- Use helmet for security headers
- Implement CORS with appropriate origins
- Rate limiting for auth endpoints
- Input sanitization

## 10. Optional Features Implementation

### Pagination
- Add page and limit query parameters
- Calculate offset based on page and limit
- Return pagination metadata in response
- Set reasonable defaults and maximums

### Filtering
- Allow filtering by common fields
- Implement search functionality
- Support date range filtering where applicable

### Soft Delete
- Add deleted_at column to tables
- Modify queries to exclude soft deleted records
- Admin-only hard delete functionality
- Restore functionality for soft deleted records

### Audit Logging
- Create middleware to log user actions
- Log request method, URL, user ID, timestamp
- Store logs in separate table or external service
- Include IP address and user agent

## 11. Testing Strategy

### Unit Tests
- Test each controller function
- Mock database calls
- Test validation rules
- Test error cases

### Integration Tests
- Test complete API endpoints
- Test authentication flow
- Test authorization restrictions
- Test data validation

### Security Tests
- Test password hashing
- Test JWT token validation
- Test role-based access control
- Test input sanitization

## 12. Documentation

### API Documentation
- Document all endpoints with examples
- Include request/response schemas
- Document authentication requirements
- Provide error code reference

### Code Documentation
- Add JSDoc comments to functions
- Document complex business logic
- Explain middleware functionality
- Document database schema relationships

## 13. Deployment Considerations

### Production Environment
- Set NODE_ENV to production
- Use production database connection
- Set secure JWT secret
- Configure appropriate logging levels

### Performance Optimization
- Implement database indexing
- Use connection pooling
- Cache frequently accessed data
- Optimize query performance

### Monitoring
- Implement request logging
- Monitor error rates
- Track API usage
- Set up alerts for critical issues

## Implementation Order

1. Project setup and basic server
2. Environment configuration
3. Database schema creation
4. Authentication system (register/login)
5. Authorization middleware
6. Basic CRUD for categorias
7. Basic CRUD for proveedores
8. Basic CRUD for productos
9. Basic CRUD for movimientos_inventario
10. Admin CRUD for usuarios
11. Input validation
12. Error handling
13. Security measures
14. Optional features
15. Testing
16. Documentation