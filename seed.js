// seed.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://Vercel-Admin-atlas-orange-game:V3Xwk0e8gNOVoC9K@atlas-orange-game.jqyxkfb.mongodb.net/?retryWrites=true&w=majority';

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['CUSTOMER', 'STAFF', 'CEO'], default: 'CUSTOMER' },
    createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to target MongoDB Atlas.');

        const hashedPassword = await bcrypt.hash('password123', 10);

        const ceo = await User.findOneAndUpdate(
            { email: 'ceo@gamehouse.com' },
            { name: 'Boss CEO', password: hashedPassword, role: 'CEO' },
            { upsert: true, new: true }
        );
        console.log('CEO Seeded:', ceo.email);

        const staff = await User.findOneAndUpdate(
            { email: 'staff@gamehouse.com' },
            { name: 'Desk Staff', password: hashedPassword, role: 'STAFF' },
            { upsert: true, new: true }
        );
        console.log('Staff Seeded:', staff.email);

        console.log('Database seeding completely successful.');
    } catch (e) {
        console.error('Seeding error:', e);
    } finally {
        await mongoose.disconnect();
    }
}

seed();
