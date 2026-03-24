// src/validations/complaintValidation.js
const { body } = require('express-validator');

const createComplaintValidation = [
    body('title', 'Title is required').notEmpty().trim().isLength({ max: 100 }),
    body('description', 'Description is required').notEmpty().trim(),
    body('category', 'Valid Category ID is required').isMongoId(),
    body('priority', 'Priority must be Low, Medium, or High').optional().isIn(['Low', 'Medium', 'High'])
];

const updateStatusValidation = [
    body('status', 'Valid status is required').isIn(['Pending', 'In Progress', 'Resolved', 'Closed']),
    body('remark', 'Remark is optional but must be a string').optional().isString()
];

module.exports = {
    createComplaintValidation,
    updateStatusValidation
};
