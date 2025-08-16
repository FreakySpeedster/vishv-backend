# Vishv Backend

A robust Node.js/Express backend API with PostgreSQL integration, featuring user authentication, JWT tokens, and comprehensive security middleware.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with secure password hashing
- **Database**: PostgreSQL integration with connection pooling
- **Security**: Helmet for security headers, CORS configuration, input validation
- **Logging**: Morgan HTTP request logger
- **Environment Management**: Dotenv for configuration
- **Development Tools**: Nodemon for auto-restart during development

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=vishv_db
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   
   JWT_SECRET=your_super_secret_jwt_key_here
   CLIENT_URL=http://localhost:3000
   ```

3. **Set up PostgreSQL database:**
   ```bash
   # Create database
   createdb vishv_db
   
   # Initialize tables
   node utils/initDB.js
   ```

## 🏃‍♂️ Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on `http://localhost:5000` (or your configured PORT).

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (requires auth)

### Users
- `GET /api/users/profile` - Get user profile (requires auth)
- `PUT /api/users/profile` - Update user profile (requires auth)
- `PUT /api/users/change-password` - Change password (requires auth)

### Example Requests

**Register:**
```json
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "SecurePass123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Login:**
```json
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Update Profile:**
```json
PUT /api/users/profile
Authorization: Bearer <your_jwt_token>
{
  "first_name": "Jane",
  "last_name": "Smith"
}
```

## 🏗️ Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── usersController.js   # User management logic
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── validation.js        # Input validation
├── models/
│   └── User.js              # User model
├── routes/
│   ├── auth.js              # Authentication routes
│   └── users.js             # User routes
├── utils/
│   └── initDB.js            # Database initialization
├── .env.example             # Environment template
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies and scripts
├── README.md                # This file
└── server.js                # Main application entry point
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: Comprehensive request validation
- **CORS**: Configurable cross-origin resource sharing
- **Helmet**: Security headers middleware
- **SQL Injection Prevention**: Parameterized queries

## 🧪 Testing

The server includes a health check endpoint:
```bash
curl http://localhost:5000/
```

Response:
```json
{
  "message": "Vishv Backend API is running!",
  "version": "1.0.0",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🚀 Deployment

1. Set `NODE_ENV=production` in your environment
2. Configure production database credentials
3. Use a strong JWT secret
4. Set up proper CORS origins
5. Use a process manager like PM2 for production

## 📝 License

This project is licensed under the ISC License.
