const { pool } = require('../config/db');

// Create hostel with amenities
const createHostel = async (adminId, hostelData) => {
    const { name, location, description, curfew_time, visitor_rules, food_policy, refund_policy, amenities } = hostelData;
    
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        
        // Insert hostel
        const [hostelResult] = await connection.query(
            `INSERT INTO hostels (admin_id, name, location, description, curfew_time, visitor_rules, food_policy, refund_policy) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [adminId, name, location, description, curfew_time, visitor_rules, food_policy, refund_policy]
        );
        
        const hostelId = hostelResult.insertId;
        
        // Insert amenities
        if (amenities) {
            await connection.query(
                `INSERT INTO amenities (hostel_id, wifi, laundry, food, study_room, parking) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [hostelId, amenities.wifi || false, amenities.laundry || false, amenities.food || false, 
                 amenities.study_room || false, amenities.parking || false]
            );
        }
        
        await connection.commit();
        return { hostelId };
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

// Get all hostels with filters
const getAllHostels = async (filters = {}) => {
    let query = `
        SELECT h.id, h.name, h.location, h.description,
               a.wifi, a.laundry, a.food, a.study_room, a.parking
        FROM hostels h
        LEFT JOIN amenities a ON h.id = a.hostel_id
        WHERE 1=1
    `;
    const params = [];
    
    // Apply amenity filters
    if (filters.wifi === 'true') {
        query += ' AND a.wifi = true';
    }
    if (filters.laundry === 'true') {
        query += ' AND a.laundry = true';
    }
    if (filters.food === 'true') {
        query += ' AND a.food = true';
    }
    if (filters.study_room === 'true') {
        query += ' AND a.study_room = true';
    }
    if (filters.parking === 'true') {
        query += ' AND a.parking = true';
    }
    
    const [hostels] = await pool.query(query, params);
    
    return hostels.map(h => ({
        id: h.id,
        name: h.name,
        location: h.location,
        description: h.description,
        amenities: {
            wifi: !!h.wifi,
            laundry: !!h.laundry,
            food: !!h.food,
            study_room: !!h.study_room,
            parking: !!h.parking
        }
    }));
};

// Get hostel by ID
const getHostelById = async (hostelId) => {
    const [hostels] = await pool.query(
        `SELECT h.*, a.wifi, a.laundry, a.food, a.study_room, a.parking
         FROM hostels h
         LEFT JOIN amenities a ON h.id = a.hostel_id
         WHERE h.id = ?`,
        [hostelId]
    );
    
    if (hostels.length === 0) {
        throw new Error('Hostel not found');
    }
    
    const h = hostels[0];
    return {
        id: h.id,
        name: h.name,
        location: h.location,
        description: h.description,
        curfew_time: h.curfew_time,
        visitor_rules: h.visitor_rules,
        food_policy: h.food_policy,
        refund_policy: h.refund_policy,
        amenities: {
            wifi: !!h.wifi,
            laundry: !!h.laundry,
            food: !!h.food,
            study_room: !!h.study_room,
            parking: !!h.parking
        }
    };
};

// Update hostel
const updateHostel = async (hostelId, adminId, hostelData) => {
    // Verify ownership
    const [hostels] = await pool.query(
        'SELECT id FROM hostels WHERE id = ? AND admin_id = ?',
        [hostelId, adminId]
    );
    
    if (hostels.length === 0) {
        throw new Error('Hostel not found or unauthorized');
    }
    
    const { name, location, description, curfew_time, visitor_rules, food_policy, refund_policy, amenities } = hostelData;
    
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        
        // Update hostel
        await connection.query(
            `UPDATE hostels SET name = ?, location = ?, description = ?, 
             curfew_time = ?, visitor_rules = ?, food_policy = ?, refund_policy = ?
             WHERE id = ?`,
            [name, location, description, curfew_time, visitor_rules, food_policy, refund_policy, hostelId]
        );
        
        // Update amenities
        if (amenities) {
            await connection.query(
                `UPDATE amenities SET wifi = ?, laundry = ?, food = ?, study_room = ?, parking = ?
                 WHERE hostel_id = ?`,
                [amenities.wifi || false, amenities.laundry || false, amenities.food || false,
                 amenities.study_room || false, amenities.parking || false, hostelId]
            );
        }
        
        await connection.commit();
        return { message: 'Hostel updated successfully' };
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

// Get admin's hostels
const getAdminHostels = async (adminId) => {
    const [hostels] = await pool.query(
        `SELECT h.*, a.wifi, a.laundry, a.food, a.study_room, a.parking
         FROM hostels h
         LEFT JOIN amenities a ON h.id = a.hostel_id
         WHERE h.admin_id = ?`,
        [adminId]
    );
    
    return hostels.map(h => ({
        id: h.id,
        name: h.name,
        location: h.location,
        description: h.description,
        amenities: {
            wifi: !!h.wifi,
            laundry: !!h.laundry,
            food: !!h.food,
            study_room: !!h.study_room,
            parking: !!h.parking
        }
    }));
};

module.exports = { createHostel, getAllHostels, getHostelById, updateHostel, getAdminHostels };
