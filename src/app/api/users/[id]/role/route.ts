import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { getSession } from '@/lib/auth';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const session = await getSession();
        if (!session || session.user.role !== 'CEO') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const { role } = await req.json();

        if (!['CUSTOMER', 'STAFF', 'CEO'].includes(role)) {
            return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
        }

        const { id } = await params;

        // Prevent CEO from demoting themselves (optional safeguard)
        if (id === session.user.id) {
            return NextResponse.json({ error: 'Cannot change your own role here' }, { status: 400 });
        }

        const updated = await User.findByIdAndUpdate(id, { role }, { new: true });

        if (!updated) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, user: updated }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
