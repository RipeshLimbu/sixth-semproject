const roomService = require('../services/room.service');

// Add room
const addRoom = async (req, res) => {
    try {
        const result = await roomService.addRoom(req.user.id, req.body);
        res.status(201).json({ ...result, message: 'Room added successfully' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get rooms by hostel
const getRoomsByHostel = async (req, res) => {
    try {
        const rooms = await roomService.getRoomsByHostel(req.params.hostelId);
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

// Update room
const updateRoom = async (req, res) => {
    try {
        const result = await roomService.updateRoom(req.params.id, req.user.id, req.body);
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

module.exports = { addRoom, getRoomsByHostel, updateRoom };
