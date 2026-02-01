const { pool } = require('../config/db');

// Update payment status
const updatePaymentStatus = async (bookingId, adminId, status, receiptUrl) => {
    // Verify admin owns hostel
    const [bookings] = await pool.query(
        `SELECT b.id FROM bookings b
         JOIN rooms r ON b.room_id = r.id
         JOIN hostels h ON r.hostel_id = h.id
         WHERE b.id = ? AND h.admin_id = ?`,
        [bookingId, adminId]
    );
    
    if (bookings.length === 0) {
        throw new Error('Booking not found or unauthorized');
    }
    
    // Update payment
    if (receiptUrl) {
        await pool.query(
            'UPDATE payments SET status = ?, receipt_url = ? WHERE booking_id = ?',
            [status, receiptUrl, bookingId]
        );
    } else {
        await pool.query(
            'UPDATE payments SET status = ? WHERE booking_id = ?',
            [status, bookingId]
        );
    }
    
    return { status };
};

// Get payment status
const getPaymentStatus = async (bookingId, userId, userRole) => {
    // Verify access
    const [bookings] = await pool.query(
        `SELECT b.student_id, h.admin_id
         FROM bookings b
         JOIN rooms r ON b.room_id = r.id
         JOIN hostels h ON r.hostel_id = h.id
         WHERE b.id = ?`,
        [bookingId]
    );
    
    if (bookings.length === 0) {
        throw new Error('Booking not found');
    }
    
    const booking = bookings[0];
    
    // Check authorization
    if (userRole === 'student' && booking.student_id !== userId) {
        throw new Error('Unauthorized');
    }
    if (userRole === 'admin' && booking.admin_id !== userId) {
        throw new Error('Unauthorized');
    }
    
    const [payments] = await pool.query(
        'SELECT booking_id, status, receipt_url FROM payments WHERE booking_id = ?',
        [bookingId]
    );
    
    if (payments.length === 0) {
        throw new Error('Payment record not found');
    }
    
    return {
        bookingId: payments[0].booking_id,
        status: payments[0].status,
        receiptUrl: payments[0].receipt_url
    };
};

module.exports = { updatePaymentStatus, getPaymentStatus };
