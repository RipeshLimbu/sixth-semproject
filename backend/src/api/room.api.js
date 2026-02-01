/**
 * Room API Documentation
 * 
 * Add Room (Admin):
 * - POST /api/rooms
 * - Headers: Authorization: Bearer <token>
 * - Request: { hostelId, roomNumber, price, capacity }
 * - Response: { roomId, message }
 * 
 * Get Rooms by Hostel:
 * - GET /api/rooms/:hostelId
 * - Response: [{ id, roomNumber, price, capacity, occupiedCount, available, roommates }]
 * 
 * Update Room (Admin):
 * - PUT /api/rooms/:id
 * - Headers: Authorization: Bearer <token>
 * - Request: { price, capacity, is_available }
 * - Response: { message }
 */

module.exports = {
    addRoom: {
        endpoint: '/api/rooms',
        method: 'POST',
        access: 'Admin only',
        request: { hostelId: 'number', roomNumber: 'string', price: 'number', capacity: 'number' },
        response: { roomId: 'number', message: 'string' }
    },
    getRoomsByHostel: {
        endpoint: '/api/rooms/:hostelId',
        method: 'GET',
        access: 'Public',
        response: [{
            id: 'number',
            roomNumber: 'string',
            price: 'number',
            capacity: 'number',
            occupiedCount: 'number',
            available: 'boolean',
            roommates: [{ name: 'string', gender: 'string', college: 'string' }]
        }]
    },
    updateRoom: {
        endpoint: '/api/rooms/:id',
        method: 'PUT',
        access: 'Admin only',
        request: { price: 'number', capacity: 'number', is_available: 'boolean' },
        response: { message: 'string' }
    }
};
