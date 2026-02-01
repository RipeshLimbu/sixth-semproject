/**
 * Hostel API Documentation
 * 
 * Create Hostel (Admin):
 * - POST /api/hostels
 * - Headers: Authorization: Bearer <token>
 * - Request: { name, location, description, curfew_time, visitor_rules, food_policy, refund_policy, amenities }
 * - Response: { hostelId, message }
 * 
 * Get All Hostels:
 * - GET /api/hostels
 * - Query: wifi, laundry, food, study_room, parking (boolean filters)
 * - Response: [{ id, name, location, description, amenities }]
 * 
 * Get Hostel by ID:
 * - GET /api/hostels/:id
 * - Response: { id, name, location, description, curfew_time, visitor_rules, food_policy, refund_policy, amenities }
 * 
 * Update Hostel (Admin):
 * - PUT /api/hostels/:id
 * - Headers: Authorization: Bearer <token>
 * - Request: Same as create
 * - Response: { message }
 */

module.exports = {
    createHostel: {
        endpoint: '/api/hostels',
        method: 'POST',
        access: 'Admin only',
        request: {
            name: 'string',
            location: 'string',
            description: 'string',
            curfew_time: 'string',
            visitor_rules: 'string',
            food_policy: 'string',
            refund_policy: 'string',
            amenities: { wifi: 'boolean', laundry: 'boolean', food: 'boolean', study_room: 'boolean', parking: 'boolean' }
        },
        response: { hostelId: 'number', message: 'string' }
    },
    getAllHostels: {
        endpoint: '/api/hostels',
        method: 'GET',
        access: 'Public',
        query: { wifi: 'boolean?', laundry: 'boolean?', food: 'boolean?', study_room: 'boolean?', parking: 'boolean?' },
        response: [{ id: 'number', name: 'string', location: 'string', description: 'string', amenities: 'object' }]
    },
    getHostelById: {
        endpoint: '/api/hostels/:id',
        method: 'GET',
        access: 'Public',
        response: { id: 'number', name: 'string', location: 'string', description: 'string', curfew_time: 'string', visitor_rules: 'string', food_policy: 'string', refund_policy: 'string', amenities: 'object' }
    },
    updateHostel: {
        endpoint: '/api/hostels/:id',
        method: 'PUT',
        access: 'Admin (owner only)',
        request: 'Same as createHostel',
        response: { message: 'string' }
    }
};
