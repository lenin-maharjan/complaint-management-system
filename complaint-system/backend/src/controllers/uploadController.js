// backend/controllers/uploadController.js
// Handles file upload operations

const fs = require('fs');
const path = require('path');
const User = require('../models/User');

// @desc    Upload profile image
// @route   POST /api/upload/profile-image
// @access  Private
const uploadProfileImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ 
                success: false, 
                message: 'No file uploaded' 
            });
        }

        // Get the file path relative to the server
        const fileUrl = `/uploads/${req.file.filename}`;

        // Update user's profile image
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { profileImage: fileUrl },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Profile image uploaded successfully',
            profileImage: fileUrl,
            user: user
        });
    } catch (error) {
        // Clean up uploaded file if there's an error
        if (req.file) {
            const filePath = path.join(__dirname, '../../uploads', req.file.filename);
            fs.unlink(filePath, (err) => {
                if (err) console.error('Error deleting file:', err);
            });
        }
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// @desc    Get profile image by user ID
// @route   GET /api/upload/profile-image/:userId
// @access  Public
const getProfileImage = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select('profileImage');

        if (!user || !user.profileImage) {
            return res.status(404).json({ 
                success: false, 
                message: 'Profile image not found' 
            });
        }

        res.status(200).json({
            success: true,
            profileImage: user.profileImage
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// @desc    Delete profile image
// @route   DELETE /api/upload/profile-image
// @access  Private
const deleteProfileImage = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user.profileImage) {
            return res.status(404).json({ 
                success: false, 
                message: 'No profile image to delete' 
            });
        }

        // Delete file from server
        const filePath = path.join(__dirname, '../../', user.profileImage);
        fs.unlink(filePath, (err) => {
            if (err) console.error('Error deleting file:', err);
        });

        // Update user document
        user.profileImage = null;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'Profile image deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

module.exports = {
    uploadProfileImage,
    getProfileImage,
    deleteProfileImage
};
