const express = require('express');
const router = express.Router();
const Vote = require('../models/Vote');
const Election = require('../models/Election');
const Blockchain = require('../blockchain/Blockchain');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

/**
 * @route   GET /api/blockchain/:electionId
 * @desc    Get blockchain for an election
 * @access  Admin only
 */
router.get('/:electionId', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { electionId } = req.params;

        // Check if election exists
        const election = await Election.findById(electionId);
        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // Get all votes (blocks) for this election
        const votes = await Vote.find({ electionId }).sort({ index: 1 });

        if (votes.length === 0) {
            return res.json({
                message: 'No votes cast yet',
                blockchain: [],
                totalBlocks: 0,
                isValid: true
            });
        }

        // Create blockchain instance
        const blockchain = new Blockchain(votes);

        // Validate blockchain
        const isValid = blockchain.isChainValid();

        res.json({
            blockchain: blockchain.getChain(),
            totalBlocks: votes.length,
            isValid,
            election: {
                id: election._id,
                title: election.title,
                totalVotes: election.totalVotes
            }
        });
    } catch (error) {
        console.error('Get blockchain error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/blockchain/:electionId/validate
 * @desc    Validate blockchain integrity
 * @access  Admin only
 */
router.get('/:electionId/validate', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { electionId } = req.params;

        // Check if election exists
        const election = await Election.findById(electionId);
        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // Get all votes for this election
        const votes = await Vote.find({ electionId }).sort({ index: 1 });

        if (votes.length === 0) {
            return res.json({
                message: 'No votes to validate',
                isValid: true,
                totalBlocks: 0
            });
        }

        // Create blockchain and validate
        const blockchain = new Blockchain(votes);
        const isValid = blockchain.isChainValid();

        res.json({
            isValid,
            totalBlocks: votes.length,
            message: isValid
                ? 'Blockchain is valid and has not been tampered with'
                : 'WARNING: Blockchain integrity compromised!',
            election: {
                id: election._id,
                title: election.title,
                totalVotes: election.totalVotes
            }
        });
    } catch (error) {
        console.error('Validate blockchain error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/blockchain/:electionId/block/:index
 * @desc    Get specific block by index
 * @access  Admin only
 */
router.get('/:electionId/block/:index', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { electionId, index } = req.params;

        const block = await Vote.findOne({
            electionId,
            index: parseInt(index)
        });

        if (!block) {
            return res.status(404).json({ message: 'Block not found' });
        }

        res.json({ block });
    } catch (error) {
        console.error('Get block error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
