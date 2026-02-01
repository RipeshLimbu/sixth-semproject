import api from './api';

// Hostel service - handles hostel operations
const hostelService = {
    // Get all hostels with optional filters
    getAll: async (filters = {}) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.append(key, value);
        });
        const response = await api.get(`/hostels?${params.toString()}`);
        return response.data;
    },

    // Get hostel by ID
    getById: async (id) => {
        const response = await api.get(`/hostels/${id}`);
        return response.data;
    },

    // Create hostel (admin)
    create: async (hostelData) => {
        const response = await api.post('/hostels', hostelData);
        return response.data;
    },

    // Update hostel (admin)
    update: async (id, hostelData) => {
        const response = await api.put(`/hostels/${id}`, hostelData);
        return response.data;
    },

    // Get admin's hostels
    getMyHostels: async () => {
        const response = await api.get('/hostels/admin/my-hostels');
        return response.data;
    },
};

export default hostelService;
