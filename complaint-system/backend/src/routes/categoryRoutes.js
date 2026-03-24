// backend/routes/categoryRoutes.js

const express = require('express');
const router = express.Router();
const { 
    getCategories, 
    createCategory, 
    deleteCategory 
} = require('../controllers/categoryController');
const { protect, admin } = require('../middleware/authMiddleware');

// All paths in this file are prefixed with /api/categories in server.js

// Public route to fetch categories
router.route('/')
    .get(getCategories);

// Admin-only routes to create/delete
router.route('/')
    .post(protect, admin, createCategory);

router.route('/:id')
    .delete(protect, admin, deleteCategory);

module.exports = router;
