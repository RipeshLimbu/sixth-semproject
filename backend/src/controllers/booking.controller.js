const bookingService = require('../services/booking.service');
const documentService = require('../services/document.service');

// Create booking
const createBooking = async (req, res) => {
    try {
        const result = await bookingService.createBooking(req.user.id, req.body);
        res.status(201).json({ ...result, message: 'Booking request submitted' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get my bookings (student)
const getMyBookings = async (req, res) => {
    try {
        const bookings = await bookingService.getStudentBookings(req.user.id);
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

// Get hostel bookings (admin)
const getHostelBookings = async (req, res) => {
    try {
        const bookings = await bookingService.getHostelBookings(req.params.hostelId, req.user.id);
        res.json(bookings);
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Approve booking
const approveBooking = async (req, res) => {
    try {
        const result = await bookingService.approveBooking(req.params.id, req.user.id);
        res.json({ ...result, message: 'Booking approved successfully' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Reject booking
const rejectBooking = async (req, res) => {
    try {
        const { reason } = req.body;
        if (!reason) {
            return res.status(400).json({ error: true, message: 'Rejection reason required' });
        }
        const result = await bookingService.rejectBooking(req.params.id, req.user.id, reason);
        res.json({ ...result, message: 'Booking rejected' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Upload document
const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: true, message: 'File required' });
        }
        
        const { type } = req.body;
        if (!type || !['id_proof', 'college_id', 'address_proof'].includes(type)) {
            return res.status(400).json({ error: true, message: 'Valid document type required' });
        }
        
        const fileUrl = '/uploads/documents/' + req.file.filename;
        const result = await documentService.uploadDocument(req.user.id, req.params.id, type, fileUrl);
        res.status(201).json({ success: true, ...result });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get booking documents
const getBookingDocuments = async (req, res) => {
    try {
        const documents = await documentService.getBookingDocuments(
            req.params.id, 
            req.user.id, 
            req.user.role
        );
        res.json(documents);
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Verify document
const verifyDocument = async (req, res) => {
    try {
        const result = await documentService.verifyDocument(req.params.id, req.user.id);
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

module.exports = { 
    createBooking, 
    getMyBookings, 
    getHostelBookings, 
    approveBooking, 
    rejectBooking,
    uploadDocument,
    getBookingDocuments,
    verifyDocument
};
