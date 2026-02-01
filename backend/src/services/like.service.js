const { pool } = require('../config/db');

// Like hostel
const likeHostel = async (studentId, hostelId) => {
    // Check if hostel exists
    const [hostels] = await pool.query(
        'SELECT id FROM hostels WHERE id = ?',
        [hostelId]
    );
    
    if (hostels.length === 0) {
        throw new Error('Hostel not found');
    }
    
    // Check if already liked
    const [existing] = await pool.query(
        'SELECT id FROM likes WHERE student_id = ? AND hostel_id = ?',
        [studentId, hostelId]
    );
    
    if (existing.length > 0) {
        throw new Error('Hostel already liked');
    }
    
    await pool.query(
        'INSERT INTO likes (student_id, hostel_id) VALUES (?, ?)',
        [studentId, hostelId]
    );
    
    return { message: 'Hostel liked' };
};

// Unlike hostel
const unlikeHostel = async (studentId, hostelId) => {
    const [result] = await pool.query(
        'DELETE FROM likes WHERE student_id = ? AND hostel_id = ?',
        [studentId, hostelId]
    );
    
    if (result.affectedRows === 0) {
        throw new Error('Like not found');
    }
    
    return { message: 'Hostel unliked' };
};

// Get liked hostels
const getLikedHostels = async (studentId) => {
    const [hostels] = await pool.query(
        `SELECT h.id, h.name, h.location
         FROM likes l
         JOIN hostels h ON l.hostel_id = h.id
         WHERE l.student_id = ?`,
        [studentId]
    );
    
    return hostels;
};

// Check if hostel is liked
const isHostelLiked = async (studentId, hostelId) => {
    const [likes] = await pool.query(
        'SELECT id FROM likes WHERE student_id = ? AND hostel_id = ?',
        [studentId, hostelId]
    );
    
    return likes.length > 0;
};

module.exports = { likeHostel, unlikeHostel, getLikedHostels, isHostelLiked };
