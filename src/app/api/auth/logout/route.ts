import { NextResponse } from 'next/server';
import { logout } from '@/lib/auth';

export async function GET() {
    await logout();
    return NextResponse.redirect(new URL('/login', process.env.NEXT_PUBLIC_APP_URL || 'https://gamehouse-azure.vercl.app/'));
}
