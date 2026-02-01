const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const { verifyToken, isAdmin } = require('../utils/authMiddleware');
const { uploadReceipt } = require('../utils/multerConfig');

// Admin routes
router.put('/:bookingId', verifyToken, isAdmin, uploadReceipt.single('receipt'), paymentController.updatePaymentStatus);

// Shared routes
router.get('/:bookingId', verifyToken, paymentController.getPaymentStatus);

module.exports = router;
