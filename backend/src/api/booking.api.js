/**
 * Booking API Documentation
 * 
 * Request Booking (Student):
 * - POST /api/bookings
 * - Headers: Authorization: Bearer <token>
 * - Request: { roomId, startDate, endDate, durationType }
 * - Response: { bookingId, status, message }
 * 
 * Get My Bookings (Student):
 * - GET /api/bookings
 * - Headers: Authorization: Bearer <token>
 * - Response: [{ id, roomNumber, hostelName, startDate, endDate, status, rejectionReason, durationType }]
 * 
 * Get Hostel Bookings (Admin):
 * - GET /api/bookings/hostel/:hostelId
 * - Headers: Authorization: Bearer <token>
 * - Response: [{ id, studentName, studentEmail, roomNumber, startDate, endDate, status, durationType }]
 * 
 * Approve Booking (Admin):
 * - PUT /api/bookings/:id/approve
 * - Headers: Authorization: Bearer <token>
 * - Response: { status, message }
 * 
 * Reject Booking (Admin):
 * - PUT /api/bookings/:id/reject
 * - Headers: Authorization: Bearer <token>
 * - Request: { reason }
 * - Response: { status, reason, message }
 * 
 * Upload Documents (Student):
 * - POST /api/bookings/:id/documents
 * - Headers: Authorization: Bearer <token>
 * - Content-Type: multipart/form-data
 * - Request: { type: 'id_proof|college_id|address_proof', file }
 * - Response: { success, documentId, fileUrl }
 * 
 * Get Booking Documents:
 * - GET /api/bookings/:id/documents
 * - Headers: Authorization: Bearer <token>
 * - Response: [{ id, type, fileUrl, verified }]
 */

module.exports = {
    createBooking: {
        endpoint: '/api/bookings',
        method: 'POST',
        access: 'Student only',
        request: { roomId: 'number', startDate: 'date', endDate: 'date', durationType: '3_months|6_months|custom' },
        response: { bookingId: 'number', status: 'string', message: 'string' }
    },
    getMyBookings: {
        endpoint: '/api/bookings',
        method: 'GET',
        access: 'Student only',
        response: [{ id: 'number', roomNumber: 'string', hostelName: 'string', startDate: 'date', endDate: 'date', status: 'string', rejectionReason: 'string|null', durationType: 'string' }]
    },
    getHostelBookings: {
        endpoint: '/api/bookings/hostel/:hostelId',
        method: 'GET',
        access: 'Admin (owner only)',
        response: [{ id: 'number', studentName: 'string', studentEmail: 'string', roomNumber: 'string', startDate: 'date', endDate: 'date', status: 'string', durationType: 'string' }]
    },
    approveBooking: {
        endpoint: '/api/bookings/:id/approve',
        method: 'PUT',
        access: 'Admin only',
        response: { status: 'string', message: 'string' }
    },
    rejectBooking: {
        endpoint: '/api/bookings/:id/reject',
        method: 'PUT',
        access: 'Admin only',
        request: { reason: 'string' },
        response: { status: 'string', reason: 'string', message: 'string' }
    },
    uploadDocuments: {
        endpoint: '/api/bookings/:id/documents',
        method: 'POST',
        access: 'Student only',
        contentType: 'multipart/form-data',
        request: { type: 'id_proof|college_id|address_proof', file: 'file' },
        response: { success: 'boolean', documentId: 'number', fileUrl: 'string' }
    },
    getBookingDocuments: {
        endpoint: '/api/bookings/:id/documents',
        method: 'GET',
        access: 'Admin/Student (owner)',
        response: [{ id: 'number', type: 'string', fileUrl: 'string', verified: 'boolean' }]
    }
};
