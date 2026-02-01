const { pool } = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Register new user
const register = async (userData) => {
    const { name, email, password, role, gender, college } = userData;
    
    // Check if user exists
    const [existing] = await pool.query(
        'SELECT id FROM users WHERE email = ?',
        [email]
    );
    
    if (existing.length > 0) {
        throw new Error('Email already registered');
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert user
    const [result] = await pool.query(
        'INSERT INTO users (name, email, password, role, gender, college) VALUES (?, ?, ?, ?, ?, ?)',
        [name, email, hashedPassword, role, gender || null, college || null]
    );
    
    return { userId: result.insertId };
};

// Login user
const login = async (email, password) => {
    // Find user
    const [users] = await pool.query(
        'SELECT * FROM users WHERE email = ?',
        [email]
    );
    
    if (users.length === 0) {
        throw new Error('Invalid credentials');
    }
    
    const user = users[0];
    
    // Verify password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        throw new Error('Invalid credentials');
    }
    
    // Generate token
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
    );
    
    return {
        token,
        role: user.role,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
};

// Get user profile
const getProfile = async (userId) => {
    const [users] = await pool.query(
        'SELECT id, name, email, role, gender, college, created_at FROM users WHERE id = ?',
        [userId]
    );
    
    if (users.length === 0) {
        throw new Error('User not found');
    }
    
    return users[0];
};

module.exports = { register, login, getProfile };
