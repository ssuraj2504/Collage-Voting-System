const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (admin or voter)
 * @access  Public
 */
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role, collegeId, department, year } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        // If role is voter, check college ID uniqueness
        if (role === 'voter' && collegeId) {
            const existingVoter = await User.findOne({ collegeId });
            if (existingVoter) {
                return res.status(400).json({ message: 'College ID already registered' });
            }
        }

        // Validate voter-specific fields
        if (role === 'voter' && (!collegeId || !department || !year)) {
            return res.status(400).json({
                message: 'College ID, department, and year are required for voters'
            });
        }

        // Create user
        const userData = {
            name,
            email,
            password,
            role: role || 'voter'
        };

        // Add voter-specific fields if applicable
        if (role === 'voter') {
            userData.collegeId = collegeId;
            userData.department = department;
            userData.year = year;
        }

        const user = new User(userData);
        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                collegeId: user.collegeId,
                department: user.department,
                year: user.year
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration', error: error.message });
    }
});

/**
 * @route   POST /api/auth/login
 * @desc    Login user and return JWT token
 * @access  Public
 */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                collegeId: user.collegeId,
                department: user.department,
                year: user.year,
                hasVoted: user.hasVoted,
                votedElectionId: user.votedElectionId
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login', error: error.message });
    }
});

/**
 * @route   GET /api/auth/me
 * @desc    Get current user info
 * @access  Private
 */
router.get('/me', auth, async (req, res) => {
    try {
        res.json({
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                role: req.user.role,
                collegeId: req.user.collegeId,
                department: req.user.department,
                year: req.user.year,
                hasVoted: req.user.hasVoted,
                votedElectionId: req.user.votedElectionId
            }
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
