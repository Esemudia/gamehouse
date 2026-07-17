import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session || session.user.role !== 'CEO') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const { name, email, password, role } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const targetRole = role && ['CUSTOMER', 'STAFF', 'CEO'].includes(role) ? role : 'STAFF';

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: targetRole
        });

        // Strip password before returning
        const safeUser = { id: user._id, name: user.name, email: user.email, role: user.role };

        return NextResponse.json({ success: true, user: safeUser }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
