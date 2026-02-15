const mongoose = require('mongoose');

const electionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Election title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Election description is required'],
        trim: true
    },
    startDate: {
        type: Date,
        required: [true, 'Start date is required']
    },
    endDate: {
        type: Date,
        required: [true, 'End date is required'],
        validate: {
            validator: function (value) {
                return value > this.startDate;
            },
            message: 'End date must be after start date'
        }
    },
    status: {
        type: String,
        enum: ['upcoming', 'active', 'ended'],
        default: 'upcoming'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    totalVotes: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Virtual populate for candidates
electionSchema.virtual('candidates', {
    ref: 'Candidate',
    localField: '_id',
    foreignField: 'electionId'
});

// Ensure virtuals are included when converting to JSON
electionSchema.set('toJSON', { virtuals: true });
electionSchema.set('toObject', { virtuals: true });

const Election = mongoose.model('Election', electionSchema);

module.exports = Election;
