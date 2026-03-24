// backend/models/Complaint.js
// Defines the schema for Complaints submitted by users

const mongoose = require('mongoose');

// Define a subdocument schema for remarks added by admins
const remarkSchema = new mongoose.Schema({
    adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const complaintSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title for the complaint']
    },
    description: {
        type: String,
        required: [true, 'Please describe the issue']
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Please select a category']
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Resolved', 'Closed'],
        default: 'Pending'
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    remarks: [remarkSchema]
}, {
    timestamps: true
});

module.exports = mongoose.model('Complaint', complaintSchema);
