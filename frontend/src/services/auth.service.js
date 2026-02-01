import api from './api';

// Auth service - handles authentication
const authService = {
    // Register new user
    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },

    // Login user
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            localStorage.setItem('role', response.data.role);
        }
        return response.data;
    },

    // Logout user
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
    },

    // Get current user profile
    getProfile: async () => {
        const response = await api.get('/auth/profile');
        return response.data;
    },

    // Get stored user
    getCurrentUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Get stored role
    getRole: () => {
        return localStorage.getItem('role');
    },

    // Check if logged in
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    // Check if admin
    isAdmin: () => {
        return localStorage.getItem('role') === 'admin';
    },

    // Check if student
    isStudent: () => {
        return localStorage.getItem('role') === 'student';
    },
};

export default authService;
