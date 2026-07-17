import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import PurchaseRequest from '@/models/PurchaseRequest';
import Link from 'next/link';
import { LogOut, Users, ShoppingBag, LayoutDashboard, ArrowRight, CheckCircle, XCircle, CalendarCheck } from 'lucide-react';
import ActionButtons from './action-buttons';

export default async function CEORequests() {
    const session = await getSession();
    if (!session || session.user.role !== 'CEO') redirect('/login');

    await connectDB();
    const requests = await PurchaseRequest.find().sort({ createdAt: -1 }).populate('staffId', 'name email').lean() as any[];

    return (
        <div className="flex h-screen bg-dark">
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">CEO Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/ceo" className="btn btn-secondary justify-start"><LayoutDashboard size={20} /> Overview</Link>
                    <Link href="/dashboard/ceo/requests" className="btn btn-primary justify-start"><ShoppingBag size={20} /> Requests</Link>
                    <Link href="/dashboard/ceo/bookings" className="btn btn-secondary justify-start"><CalendarCheck size={20} /> All Bookings</Link>
                    <Link href="/dashboard/ceo/staff" className="btn btn-secondary justify-start"><Users size={20} /> Manage Staff</Link>
                </nav>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">Purchase Requests</h1>
                    <p className="text-muted mt-2">Review and manage hardware and inventory requests.</p>
                </header>

                <div className="glass-panel w-full rounded-xl overflow-hidden">
                    {requests.length === 0 ? (
                        <div className="p-8 text-center text-muted">No purchase requests found.</div>
                    ) : (
                        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                            <thead>
                                <tr className="border-b border-glass" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <th className="p-4 font-semibold text-muted">Item</th>
                                    <th className="p-4 font-semibold text-muted">Staff</th>
                                    <th className="p-4 font-semibold text-muted">Cost</th>
                                    <th className="p-4 font-semibold text-muted">Status</th>
                                    <th className="p-4 font-semibold text-muted max-w-xs">Reason</th>
                                    <th className="p-4 font-semibold text-muted text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map(req => (
                                    <tr key={req._id.toString()} className="border-b border-glass hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                        <td className="p-4 font-medium">{req.itemName} <span className="text-muted text-sm px-2">x{req.quantity}</span></td>
                                        <td className="p-4 text-muted">{req.staffId?.name || 'Unknown'}</td>
                                        <td className="p-4 font-bold">${req.estimatedCost}</td>
                                        <td className="p-4">
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${req.status === 'APPROVED' ? 'bg-success bg-opacity-20 text-success' :
                                                req.status === 'REJECTED' ? 'bg-danger bg-opacity-20 text-danger' :
                                                    'bg-warning bg-opacity-20 text-warning'
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-muted max-w-xs">{req.reason}</td>
                                        <td className="p-4 text-right">
                                            {req.status === 'PENDING' ? (
                                                <ActionButtons id={req._id.toString()} />
                                            ) : (
                                                <span className="text-sm text-muted">Reviewed</span>
                                            )}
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
