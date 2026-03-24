# Complaint and Feedback System

A full-stack web application for users to submit, track, and manage complaints and feedback with a comprehensive authentication system and file management capabilities.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Authentication System](#authentication-system)
- [File Upload System](#file-upload-system)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Features

### Authentication System ✅
- **User Registration**: Create new accounts with email and password
- **User Login**: Secure login with JWT token-based authentication
- **Password Encryption**: Passwords are hashed using bcrypt for security
- **Protected Routes**: Routes are protected with JWT middleware
- **Role-Based Access Control**: Support for different user roles (user, admin)
- **Token Persistence**: Tokens stored in localStorage for session management
- **Logout Functionality**: Secure logout that clears tokens

### File Upload System ✅
- **Profile Image Upload**: Users can upload profile pictures
- **File Validation**: Validates file type (JPEG, PNG, GIF, WebP) and size (max 5MB)
- **Secure Storage**: Uploaded files stored securely on the server
- **Image Management**: Update and delete profile images
- **Error Handling**: Comprehensive error feedback for upload issues

### User Profile Management ✅
- **View Profile**: Display user information and profile image
- **Update Profile Image**: Easy-to-use upload interface
- **Profile Information**: Display name, email, role, and user ID
- **Image Preview**: Live preview before uploading

## Technologies Used

### Backend
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **File Upload**: Multer
- **Security**: 
  - Helmet (security headers)
  - CORS (cross-origin requests)
  - Express Rate Limiting
  - Express Mongo Sanitize
- **Validation**: express-validator
- **API Documentation**: Swagger/OpenAPI with Swagger UI
- **Logging**: Morgan
- **Runtime**: Node.js

### Frontend
- **Library**: React 19.2.4
- **Build Tool**: Vite
- **Routing**: React Router DOM v7
- **HTTP Client**: Axios
- **CSS**: Modern CSS with Grid and Flexbox

### Development Tools
- **Package Manager**: npm
- **Development Server**: Nodemon (backend), Vite dev server (frontend)
- **Linting**: ESLint

## Project Structure

```
complaint-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # MongoDB connection
│   │   │   └── swagger.js         # Swagger configuration
│   │   ├── controllers/
│   │   │   ├── authController.js  # Auth endpoints logic
│   │   │   ├── uploadController.js # File upload logic
│   │   │   └── ...
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js  # JWT verification
│   │   │   ├── uploadMiddleware.js # Multer configuration
│   │   │   ├── errorMiddleware.js # Error handling
│   │   │   └── validate.js        # Request validation
│   │   ├── models/
│   │   │   ├── User.js            # User schema with profile image
│   │   │   └── ...
│   │   ├── routes/
│   │   │   ├── authRoutes.js      # Auth endpoints
│   │   │   ├── uploadRoutes.js    # Upload endpoints
│   │   │   └── ...
│   │   ├── utils/
│   │   │   └── ErrorResponse.js   # Custom error class
│   │   └── validations/
│   │       └── authValidation.js  # Input validation rules
│   ├── uploads/                   # Uploaded files directory
│   ├── package.json
│   ├── server.js                  # Entry point
│   ├── seedAdmin.js
│   ├── .env.example               # Environment variables template
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── ProtectedRoute.jsx # Route protection component
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Auth state management
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Register.jsx       # Registration page
│   │   │   ├── Profile.jsx        # User profile with upload
│   │   │   └── index.js
│   │   ├── services/
│   │   │   └── api.js             # API client with interceptors
│   │   ├── styles/
│   │   │   ├── Auth.css           # Auth pages styling
│   │   │   ├── Profile.css        # Profile page styling
│   │   │   └── ...
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── .env.example
│   └── README.md
│
├── .gitignore
└── README.md (this file)
```

## Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or cloud instance like MongoDB Atlas)
- **Git**

### Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd complaint-system/backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create Environment File**
   ```bash
   cp .env.example .env
   ```

4. **Configure Environment Variables**
   Edit `backend/.env` and update:
   ```env
   PORT=8000
   NODE_ENV=development
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/complaint-system
   JWT_SECRET=your_secure_random_string_here_change_in_production
   CORS_ORIGIN=http://localhost:5173
   ```

5. **Start Backend Server**
   
   **For Development** (with auto-reload):
   ```bash
   npm run dev
   ```
   
   **For Production**:
   ```bash
   npm start
   ```

   Backend will run on `http://localhost:8000`

### Frontend Setup

1. **Navigate to Frontend Directory**
   ```bash
   cd complaint-system/frontend
   ```
   (from root) or
   ```bash
   cd ../frontend
   ```
   (from backend directory)

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create Environment File**
   ```bash
   cp .env.example .env
   ```

4. **Configure Environment Variables** (optional)
   Edit `frontend/.env` if needed:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

5. **Start Frontend Development Server**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:5173`

### Running Both Servers

You have multiple options:

**Option 1: Two Terminal Windows**
- Terminal 1: `cd complaint-system/backend && npm run dev`
- Terminal 2: `cd complaint-system/frontend && npm run dev`

**Option 2: Using npm-run-all (install globally)**
```bash
npm install -g npm-run-all
npm run dev:all
```
(Add this to root `package.json` if it exists)

## API Documentation

### Base URL
```
http://localhost:8000/api
```

### Swagger UI
Access API documentation at:
```
http://localhost:8000/api-docs
```

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "success": true,
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "profileImage": null,
  "token": "eyJhbGc..."
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

Request:
{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "success": true,
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "profileImage": "/uploads/profile-1234567890.jpg",
  "token": "eyJhbGc..."
}
```

#### Get Current User Profile
```
GET /auth/profile
Authorization: Bearer {token}

Response:
{
  "success": true,
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "profileImage": "/uploads/profile-1234567890.jpg",
    "createdAt": "2024-03-20T10:00:00Z"
  }
}
```

### File Upload Endpoints

#### Upload Profile Image
```
POST /upload/profile-image
Authorization: Bearer {token}
Content-Type: multipart/form-data

Request:
- file: [binary image file]

Response:
{
  "success": true,
  "message": "Profile image uploaded successfully",
  "profileImage": "/uploads/profile-1234567890.jpg",
  "user": { ... }
}
```

#### Get Profile Image
```
GET /upload/profile-image/{userId}

Response:
{
  "success": true,
  "profileImage": "/uploads/profile-1234567890.jpg"
}
```

#### Delete Profile Image
```
DELETE /upload/profile-image
Authorization: Bearer {token}

Response:
{
  "success": true,
  "message": "Profile image deleted successfully"
}
```

## Authentication System

### How JWT Works

1. **User Registrations**: Password is hashed using bcrypt and user is stored
2. **User Login**: Credentials are verified, JWT token is generated with user ID
3. **Token Storage**: Token is stored in browser's localStorage
4. **Protected Requests**: Token is sent in Authorization header with each request
5. **Token Verification**: Middleware verifies token validity and user existence
6. **Logout**: Token is removed from localStorage

### Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Expiration**: Tokens expire in 30 days
- **Secure Headers**: Helmet.js for HTTP security headers
- **CORS Protection**: Cross-origin requests controlled
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **NoSQL Injection Prevention**: Data sanitization
- **Protected Routes**: Middleware checks for valid JWT token

### Token Usage Example

```javascript
// Frontend - Automatically added by api.js interceptor
const config = {
  headers: {
    'Authorization': `Bearer ${token}`
  }
};

// Or manually:
axios.get('/api/protected-route', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
});
```

## File Upload System

### Validation Rules

- **Allowed File Types**: JPG, JPEG, PNG, GIF, WebP
- **Maximum File Size**: 5MB
- **Stored Location**: `uploads/` directory on server
- **File Naming**: Unique filenames with timestamp to prevent conflicts

### Error Handling

```javascript
// Common Upload Errors:
- "No file uploaded" - File was missing from request
- "Only image files are allowed" - Wrong file type
- "File size exceeds 5MB limit" - File too large
- "Too many files" - Multiple files sent when only one expected
```

### Client-Side Validation

The frontend handles validation before sending:
- File type check using MIME types
- File size verification
- Live preview of selected image
- User-friendly error messages

### Server-Side Validation

The backend validates:
- Multer file filter checks file type and extension
- File size limits enforced by Multer configuration
- File storage with unique naming
- Error handling with cleanup

## Best Practices

### Security Best Practices

1. **Environment Variables**
   - Never commit `.env` file to git
   - Use `.env.example` as template
   - Change JWT_SECRET in production
   - Use strong, random JWT secret

2. **Password Security**
   - Always hash passwords with bcrypt
   - Never return passwords in API responses
   - Implement password validation rules
   - Consider password reset functionality

3. **File Upload Security**
   - Validate file types on both client and server
   - Limit file sizes
   - Store files outside web root if possible
   - Use unique filenames to prevent overwrites
   - Never trust client-side validation alone

4. **Token Management**
   - Store tokens securely (localStorage for this project)
   - Implement token refresh mechanism for production
   - Set appropriate token expiration times
   - Clear tokens on logout

### Code Organization Best Practices

1. **Separation of Concerns**
   - Controllers: Business logic
   - Routes: Endpoint definitions
   - Middleware: Cross-cutting concerns
   - Models: Data schema
   - Services: Reusable business logic

2. **Frontend Patterns**
   - Use Context API for state management
   - Create reusable components
   - Separate styles in CSS files
   - Use custom hooks for logic reuse

3. **Error Handling**
   - Validate input data
   - Provide meaningful error messages
   - Use consistent error response format
   - Log errors for debugging

### Performance Best Practices

1. **Frontend**
   - Code splitting with React Router
   - Lazy load components
   - Optimize images
   - Use CSS efficiently

2. **Backend**
   - Index frequently queried fields in MongoDB
   - Pagination for large datasets
   - Cache responses when appropriate
   - Use selective field queries

## Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: Error connecting to MongoDB
```
**Solution**:
- Verify MONGO_URI is correct in `.env`
- Check MongoDB is running
- Ensure network access is allowed (for Atlas)
- Verify username/password are correct

#### 2. CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**:
- Update CORS_ORIGIN in backend `.env`
- Ensure frontend URL matches CORS_ORIGIN
- Check that backend API is running

#### 3. JWT Token Invalid
```
Not authorized, token failed
```
**Solution**:
- Verify JWT_SECRET is set in `.env`
- Check token hasn't expired
- Ensure token format is correct (Bearer {token})
- Clear localStorage and login again

#### 4. File Upload Fails
```
File size exceeds 5MB limit
```
**Solution**:
- Check file size is under 5MB
- Verify file format is supported (JPG, PNG, GIF, WebP)
- Ensure uploads directory exists
- Check server disk space

#### 5. npm install Fails
```
npm ERR! code ERESOLVE
```
**Solution**:
```bash
npm install --legacy-peer-deps
```

#### 6. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::8000
```
**Solution**:
```bash
# Kill process on port 8000
# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :8000
kill -9 <PID>
```

### Debug Mode

**Backend Debug**:
```bash
DEBUG=* npm run dev
```

**Frontend Console**:
- Open browser DevTools (F12)
- Check Console, Network, and Application tabs

## Production Deployment

### Before Deploying

1. Update `NODE_ENV` to `production`
2. Generate strong JWT_SECRET
3. Use environment-specific `.env` files
4. Enable all security headers
5. Test thoroughly in staging

### Deployment Checklist

- [ ] All env variables are set
- [ ] Database is backed up
- [ ] Passwords are hashed across the board
- [ ] JWT secret is strong and unique
- [ ] CORS is configured for production domain
- [ ] Rate limiting is appropriate
- [ ] Error logging is set up
- [ ] Frontend build is optimized (`npm run build`)
- [ ] SSL/TLS certificates are installed
- [ ] Monitoring and alerting is configured

## Contributing

When contributing to this project:
1. Create a feature branch
2. Follow the existing code style
3. Add comments to complex logic
4. Test your changes
5. Create a pull request

## License

This project is licensed under the ISC License.

## Support

For issues or questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review API documentation at `/api-docs`
3. Check console for error messages
4. Review code comments for implementation details

---

**Last Updated**: March 2024
**Version**: 1.0.0
