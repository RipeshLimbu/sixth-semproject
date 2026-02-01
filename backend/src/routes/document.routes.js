const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const { verifyToken, isAdmin } = require('../utils/authMiddleware');

// Admin routes
router.put('/:id/verify', verifyToken, isAdmin, bookingController.verifyDocument);

module.exports = router;
