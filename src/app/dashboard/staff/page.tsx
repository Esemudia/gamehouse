import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import PurchaseRequest from '@/models/PurchaseRequest';
import Link from 'next/link';
import { LogOut, LayoutDashboard, ShoppingBag, Plus } from 'lucide-react';

export default async function StaffDashboard() {
    const session = await getSession();
    if (!session) redirect('/login');

    if (session.user.role === 'CUSTOMER') redirect('/dashboard/customer');

    await connectDB();
    const requests = await PurchaseRequest.find({ staffId: session.user.id }).sort({ createdAt: -1 }).lean() as any[];

    return (
        <div className="flex h-screen bg-dark">
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">Staff Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/staff" className="btn btn-primary justify-start"><LayoutDashboard size={20} /> My Requests</Link>
                    <Link href="/dashboard/staff/manage" className="btn btn-secondary justify-start"><ShoppingBag size={20} /> Operations</Link>
                </nav>
                <div className="p-4 border-t border-glass">
                    <a href="/api/auth/logout" className="btn btn-secondary w-full justify-start text-danger"><LogOut size={20} /> Logout</a>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Hello, {session.user.name}</h1>
                        <p className="text-muted mt-2">Manage your purchase requests and daily operations.</p>
                    </div>
                    <Link href="/dashboard/staff/request" className="btn btn-primary"><Plus size={20} /> New Request</Link>
                </header>

                <h2 className="text-2xl font-bold mb-4">Your Purchase Requests</h2>

                <div className="glass-panel w-full rounded-xl overflow-hidden">
                    {requests.length === 0 ? (
                        <div className="p-8 text-center text-muted">You haven't made any purchase requests.</div>
                    ) : (
                        <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                            <thead>
                                <tr className="border-b border-glass" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <th className="p-4 font-semibold text-muted">Item</th>
                                    <th className="p-4 font-semibold text-muted">Quantity</th>
                                    <th className="p-4 font-semibold text-muted">Est. Cost</th>
                                    <th className="p-4 font-semibold text-muted">Status</th>
                                    <th className="p-4 font-semibold text-muted">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map(req => (
                                    <tr key={req._id.toString()} className="border-b border-glass transition-colors">
                                        <td className="p-4 font-medium">{req.itemName}</td>
                                        <td className="p-4 text-muted">{req.quantity}</td>
                                        <td className="p-4 font-medium">${req.estimatedCost}</td>
                                        <td className="p-4">
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${req.status === 'APPROVED' ? 'bg-success bg-opacity-20 text-success' :
                                                    req.status === 'REJECTED' ? 'bg-danger bg-opacity-20 text-danger' :
                                                        'bg-warning bg-opacity-20 text-warning'
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-muted text-sm">{new Date(req.createdAt).toLocaleDateString()}</td>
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
