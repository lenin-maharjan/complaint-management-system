// backend/controllers/complaintController.js
// Handles complaint related operations for regular users

const Complaint = require('../models/Complaint');

// @desc    Create a complaint
// @route   POST /api/complaints
// @access  Private (User)
const createComplaint = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        if (!title || !description || !category) {
            return res.status(400).json({ success: false, message: 'Please provide title, description and category' });
        }

        const complaint = await Complaint.create({
            title,
            description,
            category,
            priority,
            userId: req.user.id
        });

        // Populate category name before sending back
        const populatedComplaint = await complaint.populate('category', 'name');

        res.status(201).json({ success: true, complaint: populatedComplaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all complaints for logged-in user
// @route   GET /api/complaints
// @access  Private (User)
const getComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({ userId: req.user.id })
            .populate('category', 'name')
            .sort('-createdAt');
            
        res.status(200).json({ success: true, count: complaints.length, complaints });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get a single complaint by id (must belong to user)
// @route   GET /api/complaints/:id
// @access  Private (User)
const getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('category', 'name')
            .populate('remarks.adminId', 'name'); // Show which admin made remark

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        // Ensure user owns the complaint
        if (complaint.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'User not authorized to view this complaint' });
        }

        res.status(200).json({ success: true, complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update a complaint
// @route   PUT /api/complaints/:id
// @access  Private (User)
const updateComplaint = async (req, res) => {
    try {
        let complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        // Check for user ownership
        if (complaint.userId.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'User not authorized' });
        }

        // Prevent updating if already resolved or closed
        if (['Resolved', 'Closed'].includes(complaint.status)) {
            return res.status(400).json({ success: false, message: 'Cannot edit a resolved or closed complaint' });
        }

        // Apply allowed updates (users shouldn't update status/remarks directly)
        const allowedUpdates = {
            title: req.body.title || complaint.title,
            description: req.body.description || complaint.description,
            category: req.body.category || complaint.category,
            priority: req.body.priority || complaint.priority
        };

        complaint = await Complaint.findByIdAndUpdate(req.params.id, allowedUpdates, { new: true })
            .populate('category', 'name');

        res.status(200).json({ success: true, complaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
// @access  Private (User)
const deleteComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        // Check for user ownership
        if (complaint.userId.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'User not authorized' });
        }

        // Only allow deleting if not resolved or closed
        if (['Resolved', 'Closed'].includes(complaint.status)) {
            return res.status(400).json({ success: false, message: 'Cannot delete a resolved or closed complaint' });
        }

        await complaint.deleteOne();

        res.status(200).json({ success: true, message: 'Complaint removed' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createComplaint,
    getComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint
};
