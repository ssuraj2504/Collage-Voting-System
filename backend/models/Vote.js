const mongoose = require('mongoose');

/**
 * Vote schema represents a block in the blockchain
 * Stores all blockchain properties for persistence
 */
const voteSchema = new mongoose.Schema({
    index: {
        type: Number,
        required: true
    },
    timestamp: {
        type: String,
        required: true
    },
    voterHash: {
        type: String,
        required: true
    },
    candidateId: {
        type: String,
        required: true
    },
    electionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Election',
        required: true
    },
    previousHash: {
        type: String,
        required: true
    },
    hash: {
        type: String,
        required: true,
        unique: true
    }
}, {
    timestamps: true
});

// Index for efficient blockchain queries
voteSchema.index({ electionId: 1, index: 1 });
voteSchema.index({ hash: 1 });

const Vote = mongoose.model('Vote', voteSchema);

module.exports = Vote;
