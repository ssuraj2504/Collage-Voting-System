const express = require('express');
const router = express.Router();
const Election = require('../models/Election');
const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');
const Blockchain = require('../blockchain/Blockchain');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

/**
 * @route   POST /api/elections
 * @desc    Create a new election
 * @access  Admin only
 */
router.post('/', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { title, description, startDate, endDate } = req.body;

        // Validate required fields
        if (!title || !description || !startDate || !endDate) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Create election
        const election = new Election({
            title,
            description,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            createdBy: req.user._id,
            status: 'upcoming'
        });

        await election.save();

        res.status(201).json({
            message: 'Election created successfully',
            election
        });
    } catch (error) {
        console.error('Create election error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/elections
 * @desc    Get all elections
 * @access  Private
 */
router.get('/', auth, async (req, res) => {
    try {
        const elections = await Election.find()
            .populate('candidates')
            .sort({ createdAt: -1 });

        res.json({ elections });
    } catch (error) {
        console.error('Get elections error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/elections/:id
 * @desc    Get election by ID
 * @access  Private
 */
router.get('/:id', auth, async (req, res) => {
    try {
        const election = await Election.findById(req.params.id).populate('candidates');

        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        res.json({ election });
    } catch (error) {
        console.error('Get election error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   PUT /api/elections/:id/status
 * @desc    Update election status (start/end)
 * @access  Admin only
 */
router.put('/:id/status', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { status } = req.body;

        if (!['upcoming', 'active', 'ended'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const election = await Election.findById(req.params.id);

        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        election.status = status;
        await election.save();

        res.json({
            message: `Election ${status} successfully`,
            election
        });
    } catch (error) {
        console.error('Update election status error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/elections/:id/results
 * @desc    Get election results
 * @access  Private (only if election has ended)
 */
router.get('/:id/results', auth, async (req, res) => {
    try {
        const election = await Election.findById(req.params.id);

        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // Only show results if election has ended or user is admin
        if (election.status !== 'ended' && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Results not available yet. Election must end first.' });
        }

        // Validate blockchain before showing results
        const votes = await Vote.find({ electionId: req.params.id }).sort({ index: 1 });
        const blockchain = new Blockchain(votes);

        if (!blockchain.isChainValid()) {
            return res.status(500).json({
                message: 'Blockchain integrity compromised! Results cannot be trusted.'
            });
        }

        // Get candidates with vote counts
        const candidates = await Candidate.find({ electionId: req.params.id }).sort({ voteCount: -1 });

        res.json({
            election: {
                id: election._id,
                title: election.title,
                description: election.description,
                status: election.status,
                totalVotes: election.totalVotes
            },
            candidates,
            blockchainValid: true,
            totalBlocks: blockchain.getChain().length
        });
    } catch (error) {
        console.error('Get results error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   DELETE /api/elections/:id
 * @desc    Delete an election
 * @access  Admin only
 */
router.delete('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const election = await Election.findById(req.params.id);

        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // Delete associated candidates and votes
        await Candidate.deleteMany({ electionId: req.params.id });
        await Vote.deleteMany({ electionId: req.params.id });
        await election.deleteOne();

        res.json({ message: 'Election deleted successfully' });
    } catch (error) {
        console.error('Delete election error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
