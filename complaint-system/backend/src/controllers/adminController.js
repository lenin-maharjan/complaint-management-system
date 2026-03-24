// backend/controllers/adminController.js
// Handles administrative operations on complaints

const Complaint = require('../models/Complaint');

// @desc    Get all complaints (with optional filters)
// @route   GET /api/admin/complaints
// @access  Private/Admin
const getAdminComplaints = async (req, res) => {
    try {
        const { status, category, priority, userId } = req.query;
        let query = {};

        // Build query based on filters
        if (status) query.status = status;
        if (category) query.category = category;
        if (priority) query.priority = priority;
        if (userId) query.userId = userId;

        const complaints = await Complaint.find(query)
            .populate('userId', 'name email')
            .populate('category', 'name')
            .sort('-createdAt');

        res.status(200).json({ success: true, count: complaints.length, complaints });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update complaint status and/or add remark
// @route   PUT /api/admin/complaints/:id/status
// @access  Private/Admin
const updateComplaintStatus = async (req, res) => {
    try {
        const { status, remark } = req.body;
        
        let complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        // Update status if provided
        if (status) {
            complaint.status = status;
        }

        // Add remark if provided
        if (remark) {
            complaint.remarks.push({
                adminId: req.user.id,
                message: remark
            });
        }

        const updatedComplaint = await complaint.save();
        
        // Repopulate before sending response
        await updatedComplaint.populate(['userId', 'category']);

        res.status(200).json({ success: true, complaint: updatedComplaint });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a complaint completely
// @route   DELETE /api/admin/complaints/:id
// @access  Private/Admin
const deleteComplaintAsAdmin = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ success: false, message: 'Complaint not found' });
        }

        await complaint.deleteOne();

        res.status(200).json({ success: true, message: 'Complaint deleted by admin' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getAdminComplaints,
    updateComplaintStatus,
    deleteComplaintAsAdmin
};
