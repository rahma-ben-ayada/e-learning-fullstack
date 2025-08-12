import express from 'express';
import { register, login, getMe, updateProfile, logout } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Register user
router.post('/register', register);

// Login user
router.post('/login', login);

// Get current logged in user
router.get('/me', protect, getMe);

// Update user profile
router.put('/updateprofile', protect, updateProfile);

// Log out
router.get('/logout', protect, logout);

export default router;