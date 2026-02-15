const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Election = require('../models/Election');
const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');
const Blockchain = require('../blockchain/Blockchain');
const auth = require('../middleware/auth');

/**
 * @route   POST /api/vote
 * @desc    Cast a vote (creates blockchain block)
 * @access  Voter only
 */
router.post('/', auth, async (req, res) => {
    try {
        const { electionId, candidateId } = req.body;

        // Validate input
        if (!electionId || !candidateId) {
            return res.status(400).json({ message: 'Election ID and Candidate ID are required' });
        }

        // Check if user is a voter
        if (req.user.role !== 'voter') {
            return res.status(403).json({ message: 'Only voters can cast votes' });
        }

        // Check if election exists and is active
        const election = await Election.findById(electionId);
        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        if (election.status !== 'active') {
            return res.status(400).json({ message: 'Election is not active' });
        }

        // Check if user has already voted in this election
        if (req.user.hasVoted && req.user.votedElectionId?.toString() === electionId) {
            return res.status(400).json({ message: 'You have already voted in this election' });
        }

        // Check if candidate exists and belongs to this election
        const candidate = await Candidate.findById(candidateId);
        if (!candidate) {
            return res.status(404).json({ message: 'Candidate not found' });
        }

        if (candidate.electionId.toString() !== electionId) {
            return res.status(400).json({ message: 'Candidate does not belong to this election' });
        }

        // Load existing blockchain for this election or create new one
        const existingVotes = await Vote.find({ electionId }).sort({ index: 1 });
        const blockchain = new Blockchain(existingVotes.length > 0 ? existingVotes : null);

        // Add vote as a new block
        const newBlock = blockchain.addBlock(req.user.collegeId, candidateId, electionId);

        // Save the new block to database
        const voteRecord = new Vote({
            index: newBlock.index,
            timestamp: newBlock.timestamp,
            voterHash: newBlock.voterHash,
            candidateId: newBlock.candidateId,
            electionId: newBlock.electionId,
            previousHash: newBlock.previousHash,
            hash: newBlock.hash
        });

        await voteRecord.save();

        // Update candidate vote count
        candidate.voteCount += 1;
        await candidate.save();

        // Update election total votes
        election.totalVotes += 1;
        await election.save();

        // Mark user as voted
        req.user.hasVoted = true;
        req.user.votedElectionId = electionId;
        req.user.votedAt = new Date();
        await req.user.save();

        res.status(201).json({
            message: 'Vote cast successfully',
            receipt: {
                blockHash: newBlock.hash,
                blockIndex: newBlock.index,
                timestamp: newBlock.timestamp,
                electionId: election._id,
                electionTitle: election.title,
                message: 'Your vote has been recorded on the blockchain'
            }
        });
    } catch (error) {
        console.error('Vote error:', error);
        res.status(500).json({ message: 'Server error during voting', error: error.message });
    }
});

/**
 * @route   GET /api/vote/receipt/:electionId
 * @desc    Get voting receipt for a voter
 * @access  Voter only
 */
router.get('/receipt/:electionId', auth, async (req, res) => {
    try {
        const { electionId } = req.params;

        // Check if user is a voter
        if (req.user.role !== 'voter') {
            return res.status(403).json({ message: 'Only voters can view receipts' });
        }

        // Check if user voted in this election
        if (!req.user.hasVoted || req.user.votedElectionId?.toString() !== electionId) {
            return res.status(404).json({ message: 'No vote found for this election' });
        }

        // Get election details
        const election = await Election.findById(electionId);
        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // Find the user's vote block (by voterHash)
        const Blockchain = require('../blockchain/Blockchain');
        const blockchain = new Blockchain();
        const voterHash = blockchain.hashVoterId(req.user.collegeId);

        const voteBlock = await Vote.findOne({
            electionId,
            voterHash
        });

        if (!voteBlock) {
            return res.status(404).json({ message: 'Vote record not found' });
        }

        res.json({
            receipt: {
                blockHash: voteBlock.hash,
                blockIndex: voteBlock.index,
                timestamp: voteBlock.timestamp,
                voterHash: voteBlock.voterHash,
                electionId: election._id,
                electionTitle: election.title,
                votedAt: req.user.votedAt,
                message: 'This is your official voting receipt. The block hash proves your vote is recorded on the blockchain.'
            }
        });
    } catch (error) {
        console.error('Get receipt error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/vote/status/:electionId
 * @desc    Check if user has voted in an election
 * @access  Private
 */
router.get('/status/:electionId', auth, async (req, res) => {
    try {
        const { electionId } = req.params;

        const hasVoted = req.user.hasVoted &&
            req.user.votedElectionId?.toString() === electionId;

        res.json({
            hasVoted,
            votedAt: hasVoted ? req.user.votedAt : null
        });
    } catch (error) {
        console.error('Get vote status error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
