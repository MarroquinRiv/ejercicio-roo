/**
 * Simple test script to verify the API is working
 * Run with: node test-api.js
 */

const axios = require('axios');

// API base URL
const API_BASE_URL = 'http://localhost:3000';

// Test data
const testCategory = {
  nombre: 'Electronics',
  descripcion: 'Electronic devices and accessories'
};

const testSupplier = {
  nombre: 'Tech Supplier',
  contacto: 'John Doe',
  email: 'john@techsupplier.com',
  telefono: '123-456-7890',
  direccion: '123 Tech Street, Silicon Valley, CA'
};

const testUser = {
  nombre: 'Test Admin',
  email: 'admin@test.com',
  password: 'password123',
  rol: 'admin'
};

let authToken = '';
let categoryId = null;
let supplierId = null;
let userId = null;

// Test functions
async function testRootEndpoint() {
  try {
    const response = await axios.get(`${API_BASE_URL}/`);
    console.log('✓ Root endpoint test passed:', response.data);
    return true;
  } catch (error) {
    console.error('✗ Root endpoint test failed:', error.message);
    return false;
  }
}

async function testRegisterUser() {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, testUser);
    console.log('✓ User registration test passed:', response.data);
    userId = response.data.data.user.id;
    return true;
  } catch (error) {
    console.error('✗ User registration test failed:', error.message);
    return false;
  }
}

async function testLoginUser() {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✓ User login test passed:', response.data);
    authToken = response.data.data.token;
    return true;
  } catch (error) {
    console.error('✗ User login test failed:', error.message);
    return false;
  }
}

async function testCreateCategory() {
  try {
    const response = await axios.post(`${API_BASE_URL}/categorias`, testCategory, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('✓ Category creation test passed:', response.data);
    categoryId = response.data.data.id;
    return true;
  } catch (error) {
    console.error('✗ Category creation test failed:', error.message);
    return false;
  }
}

async function testGetCategories() {
  try {
    const response = await axios.get(`${API_BASE_URL}/categorias`);
    console.log('✓ Get categories test passed:', response.data);
    return true;
  } catch (error) {
    console.error('✗ Get categories test failed:', error.message);
    return false;
  }
}

async function testCreateSupplier() {
  try {
    const response = await axios.post(`${API_BASE_URL}/proveedores`, testSupplier, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('✓ Supplier creation test passed:', response.data);
    supplierId = response.data.data.id;
    return true;
  } catch (error) {
    console.error('✗ Supplier creation test failed:', error.message);
    return false;
  }
}

async function testGetSuppliers() {
  try {
    const response = await axios.get(`${API_BASE_URL}/proveedores`);
    console.log('✓ Get suppliers test passed:', response.data);
    return true;
  } catch (error) {
    console.error('✗ Get suppliers test failed:', error.message);
    return false;
  }
}

// Run tests
async function runTests() {
  console.log('Starting API tests...\n');
  
  // Test root endpoint
  await testRootEndpoint();
  
  // Test user registration
  await testRegisterUser();
  
  // Test user login
  await testLoginUser();
  
  // Test category operations
  await testCreateCategory();
  await testGetCategories();
  
  // Test supplier operations
  await testCreateSupplier();
  await testGetSuppliers();
  
  console.log('\nAPI tests completed.');
}

// Run the tests
runTests().catch(error => {
  console.error('Test execution error:', error);
});