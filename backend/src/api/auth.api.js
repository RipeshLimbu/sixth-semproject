/**
 * Auth API Documentation
 * 
 * Register:
 * - POST /api/auth/register
 * - Request: { name, email, password, role, gender?, college? }
 * - Response: { success, message }
 * 
 * Login:
 * - POST /api/auth/login
 * - Request: { email, password }
 * - Response: { token, role, user: { id, name, email } }
 * 
 * Get Profile:
 * - GET /api/auth/profile
 * - Headers: Authorization: Bearer <token>
 * - Response: { id, name, email, role, gender, college }
 */

module.exports = {
    register: {
        endpoint: '/api/auth/register',
        method: 'POST',
        request: { name: 'string', email: 'string', password: 'string', role: 'admin|student', gender: 'string?', college: 'string?' },
        response: { success: 'boolean', message: 'string' }
    },
    login: {
        endpoint: '/api/auth/login',
        method: 'POST',
        request: { email: 'string', password: 'string' },
        response: { token: 'string', role: 'string', user: { id: 'number', name: 'string', email: 'string' } }
    },
    getProfile: {
        endpoint: '/api/auth/profile',
        method: 'GET',
        headers: { Authorization: 'Bearer <token>' },
        response: { id: 'number', name: 'string', email: 'string', role: 'string', gender: 'string', college: 'string' }
    }
};
