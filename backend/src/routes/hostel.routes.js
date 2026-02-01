const express = require('express');
const router = express.Router();
const hostelController = require('../controllers/hostel.controller');
const { verifyToken, isAdmin } = require('../utils/authMiddleware');

// Admin routes (must come before /:id)
router.get('/admin/my-hostels', verifyToken, isAdmin, hostelController.getMyHostels);
router.post('/', verifyToken, isAdmin, hostelController.createHostel);

// Public routes
router.get('/', hostelController.getAllHostels);
router.get('/:id', hostelController.getHostelById);

// Admin update route
router.put('/:id', verifyToken, isAdmin, hostelController.updateHostel);

module.exports = router;
