import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import Link from 'next/link';
import { LogOut, LayoutDashboard, Clock, Gamepad2, Plus } from 'lucide-react';

export default async function CustomerDashboard() {
    const session = await getSession();
    if (!session) redirect('/login');

    if (session.user.role === 'CEO') redirect('/dashboard/ceo');
    if (session.user.role === 'STAFF') redirect('/dashboard/staff');

    await connectDB();
    const bookings = await Booking.find({ customerId: session.user.id }).sort({ createdAt: -1 }).lean() as any[];

    const today = new Date().toISOString().split('T')[0];
    const upcomingBookings = bookings.filter(b => b.date >= today);
    const pastBookings = bookings.filter(b => b.date < today);

    return (
        <div className="flex h-screen bg-dark">
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">Player Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/customer" className="btn btn-primary justify-start"><LayoutDashboard size={20} /> My Dashboard</Link>
                    <Link href="/book" className="btn btn-secondary justify-start"><Plus size={20} /> New Booking</Link>
                </nav>
                <div className="p-4 border-t border-glass">
                    <a href="/api/auth/logout" className="btn btn-secondary w-full justify-start text-danger"><LogOut size={20} /> Logout</a>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Hello, {session.user.name}</h1>
                        <p className="text-muted mt-2">Manage your gaming sessions.</p>
                    </div>
                    <Link href="/book" className="btn btn-primary"><Plus size={20} /> Book Session</Link>
                </header>

                <h2 className="text-2xl font-bold mb-4">Upcoming Sessions</h2>

                {upcomingBookings.length === 0 ? (
                    <div className="glass-panel p-12 text-center flex flex-col items-center mb-8">
                        <Gamepad2 size={64} color="var(--glass-border)" className="mb-4" />
                        <h3 className="text-xl font-semibold mb-2">No upcoming sessions</h3>
                        <p className="text-muted mb-6">You haven't booked any upcoming gaming sessions.</p>
                        <Link href="/book" className="btn btn-primary">Book Now</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {upcomingBookings.map(booking => (
                            <div key={booking._id.toString()} className="glass-panel p-6 rounded-xl hover:-translate-y-1 transition-transform cursor-pointer">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-primary bg-opacity-20 rounded-lg text-primary">
                                        <Gamepad2 size={24} />
                                    </div>
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${booking.status === 'PAID' ? 'bg-success bg-opacity-20 text-success' : 'bg-warning bg-opacity-20 text-warning'}`}>
                                        {booking.status}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-1">{booking.gameType}</h3>
                                <div className="flex items-center gap-2 text-muted text-sm mb-4">
                                    <Clock size={14} /> {booking.date} at {booking.time}
                                </div>
                                <div className="border-t border-glass pt-4 mt-2 flex justify-between items-center">
                                    <span className="text-sm text-muted">Amount paid</span>
                                    <span className="font-bold text-success">${booking.amount}</span>
                                </div>
                                {booking.bookingCode && (
                                    <div className="border-t border-glass pt-3 mt-3 text-center">
                                        <span className="text-xs text-muted block mb-1 uppercase tracking-wider">Verification Code</span>
                                        <span className="text-xl font-mono font-bold tracking-widest gradient-text">{booking.bookingCode}</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                <h2 className="text-2xl font-bold mb-4 mt-8">Booking History</h2>
                <div className="glass-panel rounded-xl overflow-hidden w-full">
                    {pastBookings.length === 0 ? (
                        <div className="p-8 text-center text-muted">No past bookings found.</div>
                    ) : (
                        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                            <thead>
                                <tr className="border-b border-glass" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <th className="p-4 font-semibold text-muted">Date</th>
                                    <th className="p-4 font-semibold text-muted">Time</th>
                                    <th className="p-4 font-semibold text-muted">Game Type</th>
                                    <th className="p-4 font-semibold text-muted">Code</th>
                                    <th className="p-4 font-semibold text-muted">Amount</th>
                                    <th className="p-4 font-semibold text-muted">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pastBookings.map(booking => (
                                    <tr key={booking._id.toString()} className="border-b border-glass hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                        <td className="p-4 text-muted">{booking.date}</td>
                                        <td className="p-4 text-muted">{booking.time}</td>
                                        <td className="p-4 font-medium">{booking.gameType}</td>
                                        <td className="p-4 font-mono text-muted">{booking.bookingCode || 'N/A'}</td>
                                        <td className="p-4 font-medium text-success">${booking.amount}</td>
                                        <td className="p-4">
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${booking.status === 'PAID' ? 'bg-success bg-opacity-20 text-success' :
                                                booking.status === 'VERIFIED' ? 'bg-primary bg-opacity-20 text-primary' :
                                                    'bg-warning bg-opacity-20 text-warning'}`}>
                                                {booking.status}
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
