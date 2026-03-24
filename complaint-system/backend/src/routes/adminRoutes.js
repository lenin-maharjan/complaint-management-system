// backend/routes/adminRoutes.js

const express = require('express');
const router = express.Router();
const { 
    getAdminComplaints, 
    updateComplaintStatus, 
    deleteComplaintAsAdmin 
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { updateStatusValidation } = require('../validations/complaintValidation');

router.use(protect, admin);

/**
 * @swagger
 * /api/admin/complaints:
 *   get:
 *     summary: Get all complaints (Admin)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: List of all complaints
 */
router.route('/complaints')
    .get(getAdminComplaints);

router.route('/complaints/:id')
    .delete(deleteComplaintAsAdmin);

/**
 * @swagger
 * /api/admin/complaints/{id}/status:
 *   put:
 *     summary: Update complaint status and add remark
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [Pending, In Progress, Resolved, Closed] }
 *               remark: { type: string }
 *     responses:
 *       200:
 *         description: Status updated
 */
router.route('/complaints/:id/status')
    .put(updateStatusValidation, validate, updateComplaintStatus);

module.exports = router;
