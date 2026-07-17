import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { LogOut, LayoutDashboard, ShoppingBag } from 'lucide-react';
import VerifyBooking from './VerifyBooking';

export default async function StaffManage() {
    const session = await getSession();
    if (!session) redirect('/login');

    if (session.user.role === 'CUSTOMER') redirect('/dashboard/customer');

    return (
        <div className="flex h-screen bg-dark">
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">Staff Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/staff" className="btn btn-secondary justify-start"><LayoutDashboard size={20} /> My Requests</Link>
                    <Link href="/dashboard/staff/manage" className="btn btn-primary justify-start"><ShoppingBag size={20} /> Operations</Link>
                </nav>
                <div className="p-4 border-t border-glass">
                    <a href="/api/auth/logout" className="btn btn-secondary w-full justify-start text-danger"><LogOut size={20} /> Logout</a>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">Operations Hub</h1>
                    <p className="text-muted mt-2">Verify active customer sessions and manage daily operations.</p>
                </header>

                <VerifyBooking />

            </main>
        </div>
    );
}
