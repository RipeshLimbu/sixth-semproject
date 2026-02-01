const { pool } = require('../config/db');

// Add room to hostel
const addRoom = async (adminId, roomData) => {
    const { hostelId, roomNumber, price, capacity } = roomData;
    
    // Verify admin owns hostel
    const [hostels] = await pool.query(
        'SELECT id FROM hostels WHERE id = ? AND admin_id = ?',
        [hostelId, adminId]
    );
    
    if (hostels.length === 0) {
        throw new Error('Hostel not found or unauthorized');
    }
    
    // Insert room
    const [result] = await pool.query(
        'INSERT INTO rooms (hostel_id, room_number, price, capacity) VALUES (?, ?, ?, ?)',
        [hostelId, roomNumber, price, capacity || 1]
    );
    
    return { roomId: result.insertId };
};

// Get rooms by hostel with occupancy info
const getRoomsByHostel = async (hostelId) => {
    // Get rooms
    const [rooms] = await pool.query(
        `SELECT r.id, r.room_number, r.price, r.capacity, r.is_available
         FROM rooms r
         WHERE r.hostel_id = ?`,
        [hostelId]
    );
    
    // Get occupants for each room
    const roomsWithOccupants = await Promise.all(rooms.map(async (room) => {
        const [occupants] = await pool.query(
            `SELECT u.name, u.gender, u.college
             FROM room_occupants ro
             JOIN users u ON ro.student_id = u.id
             WHERE ro.room_id = ?`,
            [room.id]
        );
        
        const occupiedCount = occupants.length;
        const available = room.is_available && occupiedCount < room.capacity;
        
        return {
            id: room.id,
            roomNumber: room.room_number,
            price: parseFloat(room.price),
            capacity: room.capacity,
            occupiedCount,
            available,
            roommates: occupants
        };
    }));
    
    return roomsWithOccupants;
};

// Update room
const updateRoom = async (roomId, adminId, roomData) => {
    // Verify admin owns hostel
    const [rooms] = await pool.query(
        `SELECT r.id FROM rooms r
         JOIN hostels h ON r.hostel_id = h.id
         WHERE r.id = ? AND h.admin_id = ?`,
        [roomId, adminId]
    );
    
    if (rooms.length === 0) {
        throw new Error('Room not found or unauthorized');
    }
    
    const { price, capacity, is_available } = roomData;
    
    await pool.query(
        'UPDATE rooms SET price = ?, capacity = ?, is_available = ? WHERE id = ?',
        [price, capacity, is_available, roomId]
    );
    
    return { message: 'Room updated successfully' };
};

// Get room by ID
const getRoomById = async (roomId) => {
    const [rooms] = await pool.query(
        `SELECT r.*, h.name as hostel_name, h.admin_id
         FROM rooms r
         JOIN hostels h ON r.hostel_id = h.id
         WHERE r.id = ?`,
        [roomId]
    );
    
    if (rooms.length === 0) {
        throw new Error('Room not found');
    }
    
    return rooms[0];
};

module.exports = { addRoom, getRoomsByHostel, updateRoom, getRoomById };
