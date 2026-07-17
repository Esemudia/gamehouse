import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    gameType: { type: String, required: true },
    status: { type: String, enum: ['PENDING', 'PAID', 'VERIFIED', 'CANCELLED'], default: 'PENDING' },
    amount: { type: Number, required: true },
    bookingCode: { type: String, unique: true, sparse: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
