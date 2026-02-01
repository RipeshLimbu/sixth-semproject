const likeService = require('../services/like.service');

// Like hostel
const likeHostel = async (req, res) => {
    try {
        const { hostelId } = req.body;
        if (!hostelId) {
            return res.status(400).json({ error: true, message: 'Hostel ID required' });
        }
        
        const result = await likeService.likeHostel(req.user.id, hostelId);
        res.status(201).json({ success: true, ...result });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Unlike hostel
const unlikeHostel = async (req, res) => {
    try {
        const result = await likeService.unlikeHostel(req.user.id, req.params.hostelId);
        res.json({ success: true, ...result });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Get liked hostels
const getLikedHostels = async (req, res) => {
    try {
        const hostels = await likeService.getLikedHostels(req.user.id);
        res.json(hostels);
    } catch (error) {
        res.status(500).json({ error: true, message: error.message });
    }
};

module.exports = { likeHostel, unlikeHostel, getLikedHostels };
