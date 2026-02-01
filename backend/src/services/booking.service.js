const { pool } = require('../config/db');

// Create booking request
const createBooking = async (studentId, bookingData) => {
    const { roomId, startDate, endDate, durationType } = bookingData;
    
    // Check room availability
    const [rooms] = await pool.query(
        'SELECT capacity, is_available FROM rooms WHERE id = ?',
        [roomId]
    );
    
    if (rooms.length === 0) {
        throw new Error('Room not found');
    }
    
    if (!rooms[0].is_available) {
        throw new Error('Room is not available');
    }
    
    // Check current occupancy
    const [occupants] = await pool.query(
        'SELECT COUNT(*) as count FROM room_occupants WHERE room_id = ?',
        [roomId]
    );
    
    if (occupants[0].count >= rooms[0].capacity) {
        throw new Error('Room is full');
    }
    
    // Check for existing pending booking
    const [existing] = await pool.query(
        `SELECT id FROM bookings 
         WHERE student_id = ? AND room_id = ? AND status = 'pending'`,
        [studentId, roomId]
    );
    
    if (existing.length > 0) {
        throw new Error('You already have a pending booking for this room');
    }
    
    // Create booking
    const [result] = await pool.query(
        `INSERT INTO bookings (room_id, student_id, start_date, end_date, duration_type) 
         VALUES (?, ?, ?, ?, ?)`,
        [roomId, studentId, startDate, endDate, durationType || 'custom']
    );
    
    // Create payment record
    await pool.query(
        'INSERT INTO payments (booking_id) VALUES (?)',
        [result.insertId]
    );
    
    return { bookingId: result.insertId, status: 'pending' };
};

// Get student's bookings
const getStudentBookings = async (studentId) => {
    const [bookings] = await pool.query(
        `SELECT b.id, b.start_date, b.end_date, b.status, b.rejection_reason, b.duration_type,
                r.room_number, h.name as hostel_name
         FROM bookings b
         JOIN rooms r ON b.room_id = r.id
         JOIN hostels h ON r.hostel_id = h.id
         WHERE b.student_id = ?
         ORDER BY b.created_at DESC`,
        [studentId]
    );
    
    return bookings.map(b => ({
        id: b.id,
        roomNumber: b.room_number,
        hostelName: b.hostel_name,
        startDate: b.start_date,
        endDate: b.end_date,
        status: b.status,
        rejectionReason: b.rejection_reason,
        durationType: b.duration_type
    }));
};

// Get hostel bookings (for admin)
const getHostelBookings = async (hostelId, adminId) => {
    // Verify admin owns hostel
    const [hostels] = await pool.query(
        'SELECT id FROM hostels WHERE id = ? AND admin_id = ?',
        [hostelId, adminId]
    );
    
    if (hostels.length === 0) {
        throw new Error('Hostel not found or unauthorized');
    }
    
    const [bookings] = await pool.query(
        `SELECT b.id, b.start_date, b.end_date, b.status, b.duration_type,
                r.room_number, u.name as student_name, u.email as student_email
         FROM bookings b
         JOIN rooms r ON b.room_id = r.id
         JOIN users u ON b.student_id = u.id
         WHERE r.hostel_id = ?
         ORDER BY b.created_at DESC`,
        [hostelId]
    );
    
    return bookings.map(b => ({
        id: b.id,
        studentName: b.student_name,
        studentEmail: b.student_email,
        roomNumber: b.room_number,
        startDate: b.start_date,
        endDate: b.end_date,
        status: b.status,
        durationType: b.duration_type
    }));
};

// Approve booking
const approveBooking = async (bookingId, adminId) => {
    // Verify admin owns hostel
    const [bookings] = await pool.query(
        `SELECT b.id, b.room_id, b.student_id, h.admin_id
         FROM bookings b
         JOIN rooms r ON b.room_id = r.id
         JOIN hostels h ON r.hostel_id = h.id
         WHERE b.id = ? AND h.admin_id = ?`,
        [bookingId, adminId]
    );
    
    if (bookings.length === 0) {
        throw new Error('Booking not found or unauthorized');
    }
    
    const booking = bookings[0];
    
    // Update booking status
    await pool.query(
        "UPDATE bookings SET status = 'approved' WHERE id = ?",
        [bookingId]
    );
    
    // Add student to room occupants
    await pool.query(
        'INSERT INTO room_occupants (room_id, student_id) VALUES (?, ?)',
        [booking.room_id, booking.student_id]
    );
    
    return { status: 'approved' };
};

// Reject booking
const rejectBooking = async (bookingId, adminId, reason) => {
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
    
    await pool.query(
        "UPDATE bookings SET status = 'rejected', rejection_reason = ? WHERE id = ?",
        [reason, bookingId]
    );
    
    return { status: 'rejected', reason };
};

// Get booking by ID
const getBookingById = async (bookingId) => {
    const [bookings] = await pool.query(
        `SELECT b.*, r.room_number, r.hostel_id, h.name as hostel_name, h.admin_id
         FROM bookings b
         JOIN rooms r ON b.room_id = r.id
         JOIN hostels h ON r.hostel_id = h.id
         WHERE b.id = ?`,
        [bookingId]
    );
    
    if (bookings.length === 0) {
        throw new Error('Booking not found');
    }
    
    return bookings[0];
};

module.exports = { 
    createBooking, 
    getStudentBookings, 
    getHostelBookings, 
    approveBooking, 
    rejectBooking,
    getBookingById
};
