// backend/config/db.js
// Handles connection to the MongoDB database using Mongoose

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // MONGODB_URI or MONGO_URI should be defined in backend/.env
        const conn = await mongoose.connect(process.env.MONGO_URI || process.env.MONGODB_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        // Exit process with failure
        process.exit(1);
    }
};

module.exports = connectDB;
