// What it is: A pool of database connections that your application can reuse.
// Role in your backend:
// Manages multiple database connections (instead of creating new ones for each request)
// Handles connection lifecycle (create, use, return to pool)
// Provides connection pooling (reuses connections for better performance)
// Handles connection errors and reconnections
// Why pooling matters:
// Without pooling: Each request creates a new database connection (slow)
// With pooling: Requests reuse existing connections (fast)


const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'vishv_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test the database connection
pool.on('connect', () => {
  if (process.env.NODE_ENV !== 'test') {
    console.log('✅ Connected to PostgreSQL database');
  }
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
  process.exit(-1);
});

// Query helper function
const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== 'test') {
      console.log('📊 Executed query', { text, duration, rows: res.rowCount });
    }
    return res;
  } catch (err) {
    console.error('❌ Database query error:', err);
    throw err;
  }
};

module.exports = {
  pool,
  query
};
