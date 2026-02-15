const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');
const Election = require('../models/Election');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

/**
 * @route   POST /api/elections/:electionId/candidates
 * @desc    Add a candidate to an election
 * @access  Admin only
 */
router.post('/:electionId/candidates', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { name, party, symbol, description } = req.body;
        const { electionId } = req.params;

        // Validate required fields
        if (!name || !party || !symbol || !description) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        // Check if election exists
        const election = await Election.findById(electionId);
        if (!election) {
            return res.status(404).json({ message: 'Election not found' });
        }

        // Don't allow adding candidates to active or ended elections
        if (election.status !== 'upcoming') {
            return res.status(400).json({
                message: 'Cannot add candidates to active or ended elections'
            });
        }

        // Create candidate
        const candidate = new Candidate({
            name,
            party,
            symbol,
            description,
            electionId
        });

        await candidate.save();

        res.status(201).json({
            message: 'Candidate added successfully',
            candidate
        });
    } catch (error) {
        console.error('Add candidate error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   GET /api/elections/:electionId/candidates
 * @desc    Get all candidates for an election
 * @access  Private
 */
router.get('/:electionId/candidates', auth, async (req, res) => {
    try {
        const candidates = await Candidate.find({ electionId: req.params.electionId });

        res.json({ candidates });
    } catch (error) {
        console.error('Get candidates error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   PUT /api/candidates/:id
 * @desc    Update a candidate
 * @access  Admin only
 */
router.put('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { name, party, symbol, description } = req.body;

        const candidate = await Candidate.findById(req.params.id);

        if (!candidate) {
            return res.status(404).json({ message: 'Candidate not found' });
        }

        // Check if election is still upcoming
        const election = await Election.findById(candidate.electionId);
        if (election.status !== 'upcoming') {
            return res.status(400).json({
                message: 'Cannot update candidates for active or ended elections'
            });
        }

        // Update fields
        if (name) candidate.name = name;
        if (party) candidate.party = party;
        if (symbol) candidate.symbol = symbol;
        if (description) candidate.description = description;

        await candidate.save();

        res.json({
            message: 'Candidate updated successfully',
            candidate
        });
    } catch (error) {
        console.error('Update candidate error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

/**
 * @route   DELETE /api/candidates/:id
 * @desc    Delete a candidate
 * @access  Admin only
 */
router.delete('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const candidate = await Candidate.findById(req.params.id);

        if (!candidate) {
            return res.status(404).json({ message: 'Candidate not found' });
        }

        // Check if election is still upcoming
        const election = await Election.findById(candidate.electionId);
        if (election.status !== 'upcoming') {
            return res.status(400).json({
                message: 'Cannot delete candidates from active or ended elections'
            });
        }

        await candidate.deleteOne();

        res.json({ message: 'Candidate deleted successfully' });
    } catch (error) {
        console.error('Delete candidate error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
