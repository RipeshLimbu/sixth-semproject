const hostelService = require('../services/hostel.service');

// Create hostel
const createHostel = async (req, res) => {
    try {
        const result = await hostelService.createHostel(req.user.id, req.body);
        res.status(201).json({ ...result, message: 'Hostel created successfully' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get all hostels
const getAllHostels = async (req, res) => {
    try {
        const hostels = await hostelService.getAllHostels(req.query);
        res.json(hostels);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

// Get hostel by ID
const getHostelById = async (req, res) => {
    try {
        const hostel = await hostelService.getHostelById(req.params.id);
        res.json(hostel);
    } catch (error) {
        res.status(404).json({ error: true, message: error.message });
    }
};

// Update hostel
const updateHostel = async (req, res) => {
    try {
        const result = await hostelService.updateHostel(req.params.id, req.user.id, req.body);
        res.json(result);
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get admin's hostels
const getMyHostels = async (req, res) => {
    try {
        const hostels = await hostelService.getAdminHostels(req.user.id);
        res.json(hostels);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

module.exports = { createHostel, getAllHostels, getHostelById, updateHostel, getMyHostels };
