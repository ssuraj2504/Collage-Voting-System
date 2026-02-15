require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

/**
 * Seed script to create demo admin account
 * Run with: npm run seed
 */

const seedAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('📊 Connected to MongoDB');

        // Check if admin already exists
        const existingAdmin = await User.findOne({ role: 'admin' });

        if (existingAdmin) {
            console.log('⚠️  Admin user already exists');
            console.log('Email:', existingAdmin.email);
            process.exit(0);
        }

        // Create demo admin
        const adminUser = new User({
            name: 'System Administrator',
            email: 'admin@voting.com',
            password: 'admin123',
            role: 'admin'
        });

        await adminUser.save();

        console.log('✅ Demo admin created successfully!');
        console.log('');
        console.log('Login credentials:');
        console.log('Email: admin@voting.com');
        console.log('Password: admin123');
        console.log('');
        console.log('⚠️  Please change the password after first login!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding admin:', error.message);
        process.exit(1);
    }
};

// Run the seed function
seedAdmin();
