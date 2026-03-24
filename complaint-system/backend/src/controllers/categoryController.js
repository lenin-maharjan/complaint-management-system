// backend/controllers/categoryController.js
// Handles Category Management for Admins and Public listing

const Category = require('../models/Category');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public (so users can see them in dropdowns)
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({}).sort('name');
        res.status(200).json({ success: true, count: categories.length, categories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create a new category
// @route   POST /api/categories
// @access  Private/Admin
const createCategory = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ success: false, message: 'Please provide a category name' });
        }

        const categoryExists = await Category.findOne({ name });

        if (categoryExists) {
            return res.status(400).json({ success: false, message: 'Category already exists' });
        }

        const category = await Category.create({ name });

        res.status(201).json({ success: true, category });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }

        // Note: In a robust real-world app, you'd check if any complaints are using this category before deleting.
        // For this implementation, we just delete it.
        await category.deleteOne();

        res.status(200).json({ success: true, message: 'Category deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getCategories,
    createCategory,
    deleteCategory
};
