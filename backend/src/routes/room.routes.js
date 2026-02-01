const express = require('express');
const router = express.Router();
const roomController = require('../controllers/room.controller');
const { verifyToken, isAdmin } = require('../utils/authMiddleware');

// Public routes
router.get('/:hostelId', roomController.getRoomsByHostel);

// Admin routes
router.post('/', verifyToken, isAdmin, roomController.addRoom);
router.put('/:id', verifyToken, isAdmin, roomController.updateRoom);

module.exports = router;
