# Quick Start Guide - Complaint Management System

This guide will get you up and running with the application in minutes!

## Prerequisites

Ensure you have installed:
- **Node.js** (v16+) - [Download](https://nodejs.org/)
- **MongoDB** - Either:
  - Local: [Download MongoDB Community](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (recommended)
- **Git** - [Download](https://git-scm.com/)

## Step-by-Step Setup (5 minutes)

### 1. Clone/Navigate to Project
```bash
cd complaint-system
```

### 2. Backend Setup (2 minutes)

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file and add your MongoDB connection
# Change MONGO_URI to your MongoDB instance
```

**Edit `.env` file:**
```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/complaint-system
JWT_SECRET=your_random_secret_key_here_12345
PORT=8000
```

Start backend:
```bash
npm run dev
```

✅ Backend running at `http://localhost:8000`
📖 API docs at `http://localhost:8000/api-docs`

### 3. Frontend Setup (Open new terminal)

From project root:
```bash
cd complaint-system/frontend

# Or from backend directory:
cd ../frontend

# Install dependencies
npm install

# Create environment file (optional)
cp .env.example .env
```

Start frontend:
```bash
npm run dev
```

✅ Frontend running at `http://localhost:5173`

## First Test

### 1. Register a New Account
- Go to `http://localhost:5173/register`
- Fill in details:
  - Name: John Doe
  - Email: john@example.com
  - Password: Password123
- Click "Sign Up"

### 2. Login
- You'll be redirected to Profile page (already logged in)
- Or go to `http://localhost:5173/login`
- Email: john@example.com
- Password: Password123

### 3. Upload Profile Image
- Click "Choose Image" button
- Select a JPG, PNG, GIF, or WebP image (max 5MB)
- Click "Upload Image"
- See preview and confirmation

### 4. Logout
- Click "Logout" button
- You'll be redirected to home page

## Common Tasks

### View API Documentation
```
http://localhost:8000/api-docs
```

### Reset Database
Delete entries from MongoDB or use seed script:
```bash
cd backend
node seedAdmin.js
```

### Access Uploaded Images
Images stored in: `backend/uploads/`
Access via: `http://localhost:8000/uploads/{filename}`

### Change JWT Secret in Production
Edit `.env`:
```env
JWT_SECRET=use-a-strong-random-string-in-production
```

### Use MongoDB Atlas (Cloud)
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update MONGO_URI in `.env`:
```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
```

## API Endpoints Summary

### Authentication
```
POST   /api/auth/register      - Create new account
POST   /api/auth/login         - Login user
GET    /api/auth/profile       - Get current user (protected)
```

### File Upload
```
POST   /api/upload/profile-image      - Upload profile image (protected)
GET    /api/upload/profile-image/:id  - Get profile image
DELETE /api/upload/profile-image      - Delete profile image (protected)
```

## Troubleshooting

### "Cannot find module" Error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "Port already in use"
Change port in backend `.env`:
```env
PORT=8001
```

### "MongoDB connection failed"
- Check MongoDB is running
- Verify connection string in `.env`
- For Atlas: whitelist your IP address

### "CORS error"
- Verify backend `.env` has correct CORS_ORIGIN:
```env
CORS_ORIGIN=http://localhost:5173
```

## File Structure Quick Reference

```
complaint-system/
├── backend/
│   ├── src/
│   │   ├── models/User.js      ← User schema with profileImage
│   │   ├── controllers/        ← Business logic
│   │   ├── routes/             ← API endpoints
│   │   └── middleware/         ← Auth, Upload validation
│   ├── uploads/                ← Uploaded images here
│   ├── .env                    ← YOUR CONFIG (don't commit!)
│   └── server.js               ← Entry point
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx       ← Login page
    │   │   ├── Register.jsx    ← Sign up page
    │   │   └── Profile.jsx     ← Profile & upload
    │   ├── context/AuthContext.jsx  ← Auth state
    │   ├── App.jsx             ← Routes
    │   └── main.jsx            ← Entry point
    └── .env                    ← Configuration (optional)
```

## Next Steps

1. **Read Full Documentation** - See `README.md` in project root
2. **Explore API** - Visit Swagger docs at `/api-docs`
3. **Customize** - Modify colors, features, add more functionality
4. **Deploy** - See deployment section in README.md

## Need Help?

- Check `README.md` - Comprehensive documentation
- Check `TROUBLESHOOTING` section in README.md
- Review console error messages
- Check browser DevTools (F12)
- Look at code comments in source files

---

**Happy Coding!** 🚀
