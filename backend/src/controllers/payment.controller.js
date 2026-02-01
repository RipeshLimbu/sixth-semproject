const paymentService = require('../services/payment.service');

// Update payment status
const updatePaymentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        if (!status || !['pending', 'paid'].includes(status)) {
            return res.status(400).json({ error: true, message: 'Valid status required' });
        }
        
        let receiptUrl = null;
        if (req.file) {
            receiptUrl = '/uploads/receipts/' + req.file.filename;
        }
        
        const result = await paymentService.updatePaymentStatus(
            req.params.bookingId, 
            req.user.id, 
            status, 
            receiptUrl
        );
        res.json({ ...result, message: 'Payment status updated' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get payment status
const getPaymentStatus = async (req, res) => {
    try {
        const payment = await paymentService.getPaymentStatus(
            req.params.bookingId, 
            req.user.id, 
            req.user.role
        );
        res.json(payment);
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

module.exports = { updatePaymentStatus, getPaymentStatus };
