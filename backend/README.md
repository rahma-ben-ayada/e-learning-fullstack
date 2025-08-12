# E-Learning Backend API

A RESTful API backend for an E-Learning platform built with Node.js, Express, MongoDB, and Mongoose.

## Features

- User registration and authentication
- JWT-based authentication
- User profile management
- Password hashing with bcrypt
- CORS configuration for frontend integration
- Comprehensive error handling
- Input validation

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- bcryptjs for password hashing
- dotenv for environment variables
- express-validator for input validation
- express-async-handler for async error handling

## Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Set up environment variables:
   - Create a `.env` file in the root of the backend directory
   - Copy the contents from `.env.example` and update the values

5. Make sure MongoDB is installed and running on your system

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e-learning
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

## Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with nodemon

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current logged in user (protected)
- `PUT /api/v1/auth/updateprofile` - Update user profile (protected)
- `GET /api/v1/auth/logout` - Logout user (protected)

### Health Check

- `GET /api/v1/health` - Health check endpoint

## Usage Examples

### Register User

```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "password123"}'
```

### Login

```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password123"}'
```

### Get User Profile (Protected)

```bash
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update User Profile (Protected)

```bash
curl -X PUT http://localhost:5000/api/v1/auth/updateprofile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"username": "newusername", "firstName": "John", "lastName": "Doe"}'
```

## Error Responses

The API returns standardized error responses in the following format:

```json
{
  "success": false,
  "error": "Error message"
}
```

## Success Responses

Success responses follow this format:

```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- CORS configured for specific frontend origins
- Input validation on all endpoints
- Error handling without exposing sensitive information

## Project Structure

```
backend/
├── config/
│   ├── db.js          # MongoDB connection
│   └── env.js         # Environment variables
├── middleware/
│   ├── auth.js        # JWT authentication middleware
│   └── error.js       # Error handling middleware
├── models/
│   └── User.js        # User model schema
├── routes/
│   └── auth.js        # Authentication routes
├── controllers/
│   └── authController.js  # Authentication logic
├── app.js             # Express app configuration
├── server.js          # Server entry point
└── .env               # Environment variables file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the ISC License.