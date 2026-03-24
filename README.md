# Complaint and Feedback Management System

A production-grade Node.js backend system for managing organizational complaints and feedback, featuring robust security, request validation, and interactive API documentation.

## 🚀 Key Features

-   **JWT-Based Authentication**: Secure registration and login with role-based access control (User/Admin).
-   **Production-Ready Backend**:
    -   **Security**: Integrated `helmet` for security headers and `mongo-sanitize` for NoSQL injection prevention.
    -   **Rate Limiting**: Protected against DoS attacks (100 requests per 15 minutes).
    -   **Input Validation**: Strict validation using `express-validator` for all incoming data.
    -   **Logging**: Real-time HTTP request logging with `morgan`.
-   **Interactive API Documentation**: Built-in Swagger UI to explore and test endpoints in the browser.
-   **Clean Architecture**: Organized folder structure (Controllers, Routes, Models, Middlewares) for scalability.

---

## 🛠 Tech Stack

-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Database**: MongoDB (Mongoose)
-   **Auth**: JSON Web Tokens (JWT) & bcrypt.js
-   **Docs**: Swagger (swagger-jsdoc & swagger-ui-express)

---

## 📂 Folder Structure

```
backend/
├── src/
│   ├── config/      # DB configurations & Swagger specs
│   ├── controllers/ # Business logic handlers
│   ├── middleware/  # Auth, Error, & Validation middlewares
│   ├── models/      # Mongoose Schemas (User, Complaint, Category)
│   ├── routes/      # API endpoint definitions
│   ├── utils/       # Utility classes (ErrorResponse)
│   └── validations/ # Request validation schemas
├── server.js        # Hardened application entry point
└── seedAdmin.js     # Initial database seeding script
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
-   Node.js installed
-   A MongoDB Atlas connection or local MongoDB instance

### 2. Environment Variables
Create a file named `.env` in the `backend/` directory:

```env
NODE_ENV=development
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 3. Installation
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

### 4. Database Seeding (Optional)
To create a default Admin user (`admin@example.com` / `admin123`) for testing:
```bash
node seedAdmin.js
```

### 5. Running the Application
**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

---

## 📖 API Documentation

### Interactive Swagger UI (Recommended)
Once the server is running, visit:
**[http://localhost:8000/api-docs](http://localhost:8000/api-docs)**

### Testing via Postman
A pre-configured Postman Collection is available in the root folder:
`complaint-system-api.postman_collection.json`

---

## 🛡 Security & Best Practices
-   **Password Hashing**: All passwords are salted and hashed using `bcrypt.js`.
-   **Global Error Handling**: Centralized middleware ensures consistent JSON error responses.
-   **Sanitization**: Input is sanitized to prevent cross-site scripting (XSS) and injection.
-   **Validation**: Every user-facing route uses schema-based validation to ensure data integrity.

---

## 📄 License
This project is licensed under the ISC License.
