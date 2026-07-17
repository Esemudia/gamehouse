import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import User from '@/models/User';
import Booking from '@/models/Booking';
import PurchaseRequest from '@/models/PurchaseRequest';
import Link from 'next/link';
import { LogOut, Users, ShoppingBag, LayoutDashboard, CalendarCheck, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export default async function CEODashboard() {
    const session = await getSession();
    if (!session || session.user.role !== 'CEO') redirect('/login');

    await connectDB();
    const usersCount = await User.countDocuments();
    const bookingsCount = await Booking.countDocuments();
    const requests = await PurchaseRequest.find({ status: 'PENDING' }).populate('staffId', 'name email').lean() as any[];

    const allPaidBookings = await Booking.find({ status: { $in: ['PAID', 'VERIFIED'] } }).lean() as any[];
    const totalRevenue = allPaidBookings.reduce((sum, b) => sum + (b.amount || 0), 0);

    const approvedRequests = await PurchaseRequest.find({ status: 'APPROVED' }).lean() as any[];
    const totalExpenses = approvedRequests.reduce((sum, req) => sum + (req.estimatedCost || 0), 0);
    const profit = totalRevenue - totalExpenses;

    return (
        <div className="flex h-screen bg-dark">
            {/* Sidebar */}
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">CEO Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/ceo" className="btn btn-primary justify-start"><LayoutDashboard size={20} /> Overview</Link>
                    <Link href="/dashboard/ceo/requests" className="btn btn-secondary justify-start"><ShoppingBag size={20} /> Requests</Link>
                    <Link href="/dashboard/ceo/bookings" className="btn btn-secondary justify-start"><CalendarCheck size={20} /> All Bookings</Link>
                    <Link href="/dashboard/ceo/staff" className="btn btn-secondary justify-start"><Users size={20} /> Manage Staff</Link>
                </nav>
                <div className="p-4 border-t border-glass">
                    <a href="/api/auth/logout" className="btn btn-secondary w-full justify-start text-danger"><LogOut size={20} /> Logout</a>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">Welcome back, {session.user.name}</h1>
                    <p className="text-muted mt-2">Here is what's happening at Nexus Gamehouse today.</p>
                </header>

                <h2 className="text-xl font-bold mb-4">Financial Overview</h2>
                <div className="flex gap-6 mb-8 w-full">
                    <div className="glass-panel p-6 flex-1 rounded-xl border border-glass">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-success rounded-lg bg-opacity-20 text-success"><TrendingUp size={24} /></div>
                            <h3 className="text-xl text-muted font-semibold">Total Revenue</h3>
                        </div>
                        <p className="text-4xl font-bold mt-4 text-success">${totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="glass-panel p-6 flex-1 rounded-xl border border-glass">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-danger rounded-lg bg-opacity-20 text-danger"><TrendingDown size={24} /></div>
                            <h3 className="text-xl text-muted font-semibold">Total Expenses</h3>
                        </div>
                        <p className="text-4xl font-bold mt-4 text-danger">${totalExpenses.toLocaleString()}</p>
                    </div>
                    <div className="glass-panel p-6 flex-1 rounded-xl border-t-[3px] border-primary">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-primary rounded-lg bg-opacity-20 text-primary"><DollarSign size={24} /></div>
                            <h3 className="text-xl text-muted font-semibold">Net Profit</h3>
                        </div>
                        <p className={`text-5xl font-extrabold mt-4 ${profit >= 0 ? 'text-white' : 'text-danger'}`}>
                            {profit < 0 ? '-' : ''}${Math.abs(profit).toLocaleString()}
                        </p>
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-4">Operational Stats</h2>
                <div className="flex gap-6 mb-8 w-full">
                    <div className="glass-panel p-6 flex-1 rounded-xl">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-primary rounded-lg shadow-[0_0_15px_rgba(99,102,241,0.5)]"><Users size={24} color="white" /></div>
                            <h3 className="text-xl text-muted font-semibold">Total Users</h3>
                        </div>
                        <p className="text-4xl font-bold mt-4">{usersCount}</p>
                    </div>
                    <div className="glass-panel p-6 flex-1 rounded-xl">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-success rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.5)]"><CalendarCheck size={24} color="white" /></div>
                            <h3 className="text-xl text-muted font-semibold">Total Bookings</h3>
                        </div>
                        <p className="text-4xl font-bold mt-4">{bookingsCount}</p>
                    </div>
                    <div className="glass-panel p-6 flex-1 rounded-xl">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-warning rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.5)]"><ShoppingBag size={24} color="white" /></div>
                            <h3 className="text-xl text-muted font-semibold">Pending Requests</h3>
                        </div>
                        <p className="text-4xl font-bold mt-4">{requests.length}</p>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">Pending Purchase Requests</h2>
                <div className="glass-panel rounded-xl overflow-hidden w-full">
                    {requests.length === 0 ? (
                        <div className="p-8 text-center text-muted">No pending requests directly from staff.</div>
                    ) : (
                        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                            <thead>
                                <tr className="border-b border-glass" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <th className="p-4 font-semibold text-muted">Item</th>
                                    <th className="p-4 font-semibold text-muted">Staff</th>
                                    <th className="p-4 font-semibold text-muted">Cost</th>
                                    <th className="p-4 font-semibold text-muted">Reason</th>
                                    <th className="p-4 font-semibold text-muted">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map(req => (
                                    <tr key={req._id.toString()} className="border-b border-glass hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                        <td className="p-4 font-medium">{req.itemName} x{req.quantity}</td>
                                        <td className="p-4 text-muted">{req.staffId?.name || 'Unknown'}</td>
                                        <td className="p-4 font-medium text-success">${req.estimatedCost}</td>
                                        <td className="p-4 text-muted max-w-xs truncate">{req.reason}</td>
                                        <td className="p-4">
                                            <Link href={`/dashboard/ceo/requests`} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>Review</Link>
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
