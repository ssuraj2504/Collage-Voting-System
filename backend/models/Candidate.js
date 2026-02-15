const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Candidate name is required'],
        trim: true
    },
    party: {
        type: String,
        required: [true, 'Party name is required'],
        trim: true
    },
    symbol: {
        type: String,
        required: [true, 'Party symbol is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Candidate description is required'],
        trim: true
    },
    electionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Election',
        required: true
    },
    voteCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Index for efficient queries
candidateSchema.index({ electionId: 1 });

const Candidate = mongoose.model('Candidate', candidateSchema);

module.exports = Candidate;
