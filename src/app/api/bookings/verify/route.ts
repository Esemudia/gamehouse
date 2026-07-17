import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session || (session.user.role !== 'STAFF' && session.user.role !== 'CEO')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const { bookingCode } = await req.json();

        if (!bookingCode) {
            return NextResponse.json({ error: 'Booking code is required' }, { status: 400 });
        }

        const booking = await Booking.findOne({ bookingCode: bookingCode.toUpperCase() }).populate('customerId', 'name email');

        if (!booking) {
            return NextResponse.json({ error: 'Invalid booking code' }, { status: 404 });
        }

        if (booking.status === 'VERIFIED') {
            return NextResponse.json({ error: 'Booking is already verified', booking }, { status: 400 });
        }

        if (booking.status === 'CANCELLED') {
            return NextResponse.json({ error: 'Booking has been cancelled', booking }, { status: 400 });
        }

        booking.status = 'VERIFIED';
        await booking.save();

        return NextResponse.json({ success: true, booking }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
