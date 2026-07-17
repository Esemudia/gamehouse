import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const { date, time, gameType, amount } = await req.json();

        if (!date || !time || !gameType || !amount) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const bookingCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        const booking = await Booking.create({
            customerId: session.user.id,
            date,
            time,
            gameType,
            amount,
            bookingCode,
            status: 'PAID' // Mocking auto-payment success upon booking
        });

        return NextResponse.json({ success: true, booking }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        const session = await getSession();
        if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        await connectDB();
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');

        let query = {};
        if (session.user.role === 'CUSTOMER') {
            query = { customerId: session.user.id };
        } else if (userId) {
            query = { customerId: userId };
        }

        const bookings = await Booking.find(query).sort({ createdAt: -1 }).populate('customerId', 'name email');
        return NextResponse.json({ bookings }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
