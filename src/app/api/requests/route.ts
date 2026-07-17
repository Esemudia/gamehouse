import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import PurchaseRequest from '@/models/PurchaseRequest';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session || (session.user.role !== 'STAFF' && session.user.role !== 'CEO')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectDB();
        const { itemName, quantity, estimatedCost, reason } = await req.json();

        if (!itemName || !quantity || !estimatedCost || !reason) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const pr = await PurchaseRequest.create({
            staffId: session.user.id,
            itemName,
            quantity,
            estimatedCost,
            reason,
            status: 'PENDING'
        });

        return NextResponse.json({ success: true, request: pr }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
