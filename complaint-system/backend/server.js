// backend/server.js
// Production-Ready Entry Point

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const swaggerUi = require('swagger-ui-express');

const connectDB = require('./src/config/db');
const swaggerSpecs = require('./src/config/swagger');
const { errorHandler } = require('./src/middleware/errorMiddleware');

// Route imports
const authRoutes = require('./src/routes/authRoutes');
const complaintRoutes = require('./src/routes/complaintRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const uploadRoutes = require('./src/routes/uploadRoutes');

const app = express();

// 1. Security Headers
app.use(helmet());

// 2. Body Parser
app.use(express.json());

// 3. NoSQL Injection Protection
// app.use(mongoSanitize());

// 4. Rate Limiting (100 requests per 15 minutes)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100,
    message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api', limiter);

// 5. Logging (Morgan)
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// 6. CORS
app.use(cors());

// Connect DB
connectDB();

// 7. API Documentation (Swagger)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// 8. Serve Static Files (for uploaded files)
app.use('/uploads', express.static('uploads'));

// 9. Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Complaint System API. Visit /api-docs for documentation.' });
});

// Centralized Error Handling (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📖 Documentation available at http://localhost:${PORT}/api-docs`);
});
