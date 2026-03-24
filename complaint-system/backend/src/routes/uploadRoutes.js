// backend/routes/uploadRoutes.js
// Routes for file upload operations

const express = require('express');
const router = express.Router();
const { 
    uploadProfileImage, 
    getProfileImage,
    deleteProfileImage 
} = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');
const { upload, handleUploadError } = require('../middleware/uploadMiddleware');

/**
 * @swagger
 * /api/upload/profile-image:
 *   post:
 *     summary: Upload user profile image
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Profile image uploaded successfully
 */
router.post(
    '/profile-image',
    protect,
    upload.single('file'),
    handleUploadError,
    uploadProfileImage
);

/**
 * @swagger
 * /api/upload/profile-image/{userId}:
 *   get:
 *     summary: Get user profile image
 *     tags: [Upload]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Profile image URL
 */
router.get('/profile-image/:userId', getProfileImage);

/**
 * @swagger
 * /api/upload/profile-image:
 *   delete:
 *     summary: Delete user profile image
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile image deleted successfully
 */
router.delete('/profile-image', protect, deleteProfileImage);

module.exports = router;
