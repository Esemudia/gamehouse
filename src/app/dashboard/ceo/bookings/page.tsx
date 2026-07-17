import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import Link from 'next/link';
import { LogOut, Users, ShoppingBag, LayoutDashboard, CalendarCheck } from 'lucide-react';

export default async function CEOBookings() {
    const session = await getSession();
    if (!session || session.user.role !== 'CEO') redirect('/login');

    await connectDB();
    const bookings = await Booking.find().sort({ createdAt: -1 }).populate('customerId', 'name email').lean() as any[];

    return (
        <div className="flex h-screen bg-dark">
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">CEO Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/ceo" className="btn btn-secondary justify-start"><LayoutDashboard size={20} /> Overview</Link>
                    <Link href="/dashboard/ceo/requests" className="btn btn-secondary justify-start"><ShoppingBag size={20} /> Requests</Link>
                    <Link href="/dashboard/ceo/bookings" className="btn btn-primary justify-start"><CalendarCheck size={20} /> All Bookings</Link>
                    <Link href="/dashboard/ceo/staff" className="btn btn-secondary justify-start"><Users size={20} /> Manage Staff</Link>
                </nav>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">All Bookings</h1>
                    <p className="text-muted mt-2">Monitor all daily customer bookings and transactions.</p>
                </header>

                <div className="glass-panel w-full rounded-xl overflow-hidden">
                    {bookings.length === 0 ? (
                        <div className="p-8 text-center text-muted">No bookings found in the system.</div>
                    ) : (
                        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                            <thead>
                                <tr className="border-b border-glass" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <th className="p-4 font-semibold text-muted">Customer</th>
                                    <th className="p-4 font-semibold text-muted">Date & Time</th>
                                    <th className="p-4 font-semibold text-muted">Station</th>
                                    <th className="p-4 font-semibold text-muted">Amount</th>
                                    <th className="p-4 font-semibold text-muted">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(book => (
                                    <tr key={book._id.toString()} className="border-b border-glass hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                        <td className="p-4">
                                            <div className="font-medium">{book.customerId?.name || 'Unknown'}</div>
                                            <div className="text-xs text-muted">{book.customerId?.email}</div>
                                        </td>
                                        <td className="p-4 text-muted">{book.date} at {book.time}</td>
                                        <td className="p-4 font-medium">{book.gameType}</td>
                                        <td className="p-4 font-bold text-success">${book.amount}</td>
                                        <td className="p-4">
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${book.status === 'PAID' ? 'bg-success bg-opacity-20 text-success' :
                                                book.status === 'VERIFIED' ? 'bg-primary bg-opacity-20 text-primary' :
                                                    'bg-warning bg-opacity-20 text-warning'
                                                }`}>
                                                {book.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
}
