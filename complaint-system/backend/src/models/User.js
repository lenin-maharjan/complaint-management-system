// backend/models/User.js
// Defines the schema for Users in the system (Requesters and Admins)

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please add a password'],
        select: false // Don't include password by default in queries
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
     },
    profileImage: {
        type: String,
        default: null // URL path to the profile image
    },
    phone: {
        type: String,
        default: null
    },
    bio: {
        type: String,
        default: null
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

module.exports = mongoose.model('User', userSchema);
