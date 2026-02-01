const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const { verifyToken, isAdmin, isStudent } = require('../utils/authMiddleware');
const { uploadDocument } = require('../utils/multerConfig');

// Student routes
router.post('/', verifyToken, isStudent, bookingController.createBooking);
router.get('/', verifyToken, isStudent, bookingController.getMyBookings);
router.post('/:id/documents', verifyToken, isStudent, uploadDocument.single('file'), bookingController.uploadDocument);

// Admin routes
router.get('/hostel/:hostelId', verifyToken, isAdmin, bookingController.getHostelBookings);
router.put('/:id/approve', verifyToken, isAdmin, bookingController.approveBooking);
router.put('/:id/reject', verifyToken, isAdmin, bookingController.rejectBooking);

// Shared routes
router.get('/:id/documents', verifyToken, bookingController.getBookingDocuments);

module.exports = router;
