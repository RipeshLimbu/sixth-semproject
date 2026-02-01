import api from './api';

// Room service - handles room operations
const roomService = {
    // Get rooms by hostel ID
    getByHostel: async (hostelId) => {
        const response = await api.get(`/rooms/${hostelId}`);
        return response.data;
    },

    // Add room (admin)
    create: async (roomData) => {
        const response = await api.post('/rooms', roomData);
        return response.data;
    },

    // Update room (admin)
    update: async (id, roomData) => {
        const response = await api.put(`/rooms/${id}`, roomData);
        return response.data;
    },
};

export default roomService;
