/**
 * API Documentation Index
 * 
 * All API endpoints for Hostel Hub
 */

const authApi = require('./auth.api');
const hostelApi = require('./hostel.api');
const roomApi = require('./room.api');
const bookingApi = require('./booking.api');

module.exports = {
    auth: authApi,
    hostel: hostelApi,
    room: roomApi,
    booking: bookingApi
};
