const authService = require('../services/auth.service');

// Register user
const register = async (req, res) => {
    try {
        const { name, email, password, role, gender, college } = req.body;
        
        if (!name || !email || !password || !role) {
            return res.status(400).json({ error: true, message: 'Missing required fields' });
        }
        
        if (!['admin', 'student'].includes(role)) {
            return res.status(400).json({ error: true, message: 'Invalid role' });
        }
        
        await authService.register({ name, email, password, role, gender, college });
        res.status(201).json({ success: true, message: 'User registered successfully' });
    } catch (error) {
        res.status(400).json({ error: true, message: error.message });
    }
};

// Login user
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: true, message: 'Email and password required' });
        }
        
        const result = await authService.login(email, password);
        res.json(result);
    } catch (error) {
        res.status(401).json({ error: true, message: error.message });
    }
};

// Get profile
const getProfile = async (req, res) => {
    try {
        const profile = await authService.getProfile(req.user.id);
        res.json(profile);
    } catch (error) {
        res.status(404).json({ error: true, message: error.message });
    }
};

module.exports = { register, login, getProfile };
