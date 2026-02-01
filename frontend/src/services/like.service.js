import api from './api';

// Like service - handles favorites
const likeService = {
    // Like hostel (student)
    like: async (hostelId) => {
        const response = await api.post('/likes', { hostelId });
        return response.data;
    },

    // Unlike hostel (student)
    unlike: async (hostelId) => {
        const response = await api.delete(`/likes/${hostelId}`);
        return response.data;
    },

    // Get liked hostels (student)
    getLiked: async () => {
        const response = await api.get('/likes');
        return response.data;
    },
};

export default likeService;
