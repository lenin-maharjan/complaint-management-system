// backend/routes/complaintRoutes.js

const express = require('express');
const router = express.Router();
const { 
    createComplaint, 
    getComplaints, 
    getComplaintById,
    updateComplaint,
    deleteComplaint
} = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { createComplaintValidation } = require('../validations/complaintValidation');

/**
 * @swagger
 * /api/complaints:
 *   get:
 *     summary: Get all complaints for logged-in user
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of complaints
 *   post:
 *     summary: Create a new complaint
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description, category]
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               category: { type: string }
 *               priority: { type: string, enum: [Low, Medium, High] }
 *     responses:
 *       201:
 *         description: Complaint created
 */
router.route('/')
    .post(protect, createComplaintValidation, validate, createComplaint)
    .get(protect, getComplaints);

/**
 * @swagger
 * /api/complaints/{id}:
 *   get:
 *     summary: Get complaint by ID
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Success
 */
router.route('/:id')
    .get(protect, getComplaintById)
    .put(protect, createComplaintValidation, validate, updateComplaint)
    .delete(protect, deleteComplaint);

module.exports = router;
