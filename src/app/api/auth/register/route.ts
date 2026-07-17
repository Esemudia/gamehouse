import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { login } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        await connectDB();
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Auto-assign first user as CEO for testing purposes, others as CUSTOMER
        const count = await User.countDocuments();
        const role = count === 0 ? 'CEO' : 'CUSTOMER';

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        const userInfo = { id: user._id.toString(), email: user.email, role: user.role, name: user.name };
        await login(userInfo);

        return NextResponse.json({ success: true, user: userInfo }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
