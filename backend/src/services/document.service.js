const { pool } = require('../config/db');

// Upload document
const uploadDocument = async (studentId, bookingId, type, fileUrl) => {
    // Verify booking belongs to student and is approved
    const [bookings] = await pool.query(
        "SELECT id FROM bookings WHERE id = ? AND student_id = ? AND status = 'approved'",
        [bookingId, studentId]
    );
    
    if (bookings.length === 0) {
        throw new Error('Booking not found or not approved');
    }
    
    // Check if document type already exists
    const [existing] = await pool.query(
        'SELECT id FROM documents WHERE booking_id = ? AND type = ?',
        [bookingId, type]
    );
    
    if (existing.length > 0) {
        // Update existing document
        await pool.query(
            'UPDATE documents SET file_url = ?, verified = false WHERE id = ?',
            [fileUrl, existing[0].id]
        );
        return { documentId: existing[0].id, fileUrl };
    }
    
    // Insert new document
    const [result] = await pool.query(
        'INSERT INTO documents (student_id, booking_id, type, file_url) VALUES (?, ?, ?, ?)',
        [studentId, bookingId, type, fileUrl]
    );
    
    return { documentId: result.insertId, fileUrl };
};

// Get booking documents
const getBookingDocuments = async (bookingId, userId, userRole) => {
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
    
    const [documents] = await pool.query(
        'SELECT id, type, file_url, verified, uploaded_at FROM documents WHERE booking_id = ?',
        [bookingId]
    );
    
    return documents.map(d => ({
        id: d.id,
        type: d.type,
        fileUrl: d.file_url,
        verified: !!d.verified,
        uploadedAt: d.uploaded_at
    }));
};

// Verify document (admin)
const verifyDocument = async (documentId, adminId) => {
    // Verify admin owns hostel
    const [docs] = await pool.query(
        `SELECT d.id FROM documents d
         JOIN bookings b ON d.booking_id = b.id
         JOIN rooms r ON b.room_id = r.id
         JOIN hostels h ON r.hostel_id = h.id
         WHERE d.id = ? AND h.admin_id = ?`,
        [documentId, adminId]
    );
    
    if (docs.length === 0) {
        throw new Error('Document not found or unauthorized');
    }
    
    await pool.query(
        'UPDATE documents SET verified = true WHERE id = ?',
        [documentId]
    );
    
    return { message: 'Document verified successfully' };
};

module.exports = { uploadDocument, getBookingDocuments, verifyDocument };
