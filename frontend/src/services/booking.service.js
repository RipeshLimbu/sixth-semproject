import api from './api';

// Booking service - handles booking operations
const bookingService = {
    // Create booking (student)
    create: async (bookingData) => {
        const response = await api.post('/bookings', bookingData);
        return response.data;
    },

    // Get my bookings (student)
    getMyBookings: async () => {
        const response = await api.get('/bookings');
        return response.data;
    },

    // Get hostel bookings (admin)
    getHostelBookings: async (hostelId) => {
        const response = await api.get(`/bookings/hostel/${hostelId}`);
        return response.data;
    },

    // Approve booking (admin)
    approve: async (bookingId) => {
        const response = await api.put(`/bookings/${bookingId}/approve`);
        return response.data;
    },

    // Reject booking (admin)
    reject: async (bookingId, reason) => {
        const response = await api.put(`/bookings/${bookingId}/reject`, { reason });
        return response.data;
    },

    // Upload document (student)
    uploadDocument: async (bookingId, type, file) => {
        const formData = new FormData();
        formData.append('type', type);
        formData.append('file', file);
        const response = await api.post(`/bookings/${bookingId}/documents`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    // Get booking documents
    getDocuments: async (bookingId) => {
        const response = await api.get(`/bookings/${bookingId}/documents`);
        return response.data;
    },

    // Verify document (admin)
    verifyDocument: async (documentId) => {
        const response = await api.put(`/documents/${documentId}/verify`);
        return response.data;
    },

    // Get payment status
    getPayment: async (bookingId) => {
        const response = await api.get(`/payments/${bookingId}`);
        return response.data;
    },

    // Update payment (admin)
    updatePayment: async (bookingId, status, receipt) => {
        const formData = new FormData();
        formData.append('status', status);
        if (receipt) formData.append('receipt', receipt);
        const response = await api.put(`/payments/${bookingId}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },
};

export default bookingService;
