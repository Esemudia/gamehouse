import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const session = request.cookies.get('session')?.value;
    const path = request.nextUrl.pathname;

    const isProtectedRoute = path.startsWith('/dashboard');

    if (isProtectedRoute) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        try {
            const parsed = await decrypt(session);
            const user = parsed.user;

            if (path.startsWith('/dashboard/ceo') && user.role !== 'CEO') {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }

            if (path.startsWith('/dashboard/staff') && user.role !== 'STAFF' && user.role !== 'CEO') {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }

        } catch (e) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};
