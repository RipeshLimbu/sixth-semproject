const express = require('express');
const router = express.Router();
const likeController = require('../controllers/like.controller');
const { verifyToken, isStudent } = require('../utils/authMiddleware');

// Student routes
router.post('/', verifyToken, isStudent, likeController.likeHostel);
router.delete('/:hostelId', verifyToken, isStudent, likeController.unlikeHostel);
router.get('/', verifyToken, isStudent, likeController.getLikedHostels);

module.exports = router;
