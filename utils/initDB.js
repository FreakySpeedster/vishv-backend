const { query } = require('../config/database');

const createUsersTable = async () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Create index on email for faster lookups
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
  `;

  try {
    await query(createTableQuery);
    if (process.env.NODE_ENV !== 'test') {
      console.log('✅ Users table created successfully');
    }
  } catch (error) {
    console.error('❌ Error creating users table:', error);
    throw error;
  }
};

const initializeDatabase = async () => {
  try {
    if (process.env.NODE_ENV !== 'test') {
      console.log('🔄 Initializing database...');
    }
    
    await createUsersTable();
    
    if (process.env.NODE_ENV !== 'test') {
      console.log('✅ Database initialization completed');
    }
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
};

// Run initialization if this file is executed directly
if (require.main === module) {
  require('dotenv').config();
  initializeDatabase();
}

module.exports = { initializeDatabase, createUsersTable };
