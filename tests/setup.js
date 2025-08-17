const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env.test') });

const { initializeDatabase } = require('../utils/initDB');
const { pool, query } = require('../config/database');

beforeAll(async () => {
  await initializeDatabase();
});

beforeEach(async () => {
  // Clear the users table before each test
  await query('DELETE FROM users');
});

afterAll(async () => {
  // Close the database connection pool
  await pool.end();
});
