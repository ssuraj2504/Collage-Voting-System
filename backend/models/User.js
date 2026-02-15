const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters']
    },
    role: {
        type: String,
        enum: ['admin', 'voter'],
        default: 'voter'
    },
    // Voter-specific fields
    collegeId: {
        type: String,
        required: function () { return this.role === 'voter'; },
        sparse: true,
        unique: true
    },
    department: {
        type: String,
        required: function () { return this.role === 'voter'; }
    },
    year: {
        type: Number,
        required: function () { return this.role === 'voter'; },
        min: 1,
        max: 4
    },
    hasVoted: {
        type: Boolean,
        default: false
    },
    votedElectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Election',
        default: null
    },
    votedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.password;
    return obj;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
