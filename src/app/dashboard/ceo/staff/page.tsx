import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import User from '@/models/User';
import Link from 'next/link';
import { LogOut, Users, ShoppingBag, LayoutDashboard, CalendarCheck } from 'lucide-react';
import RoleSelect from './RoleSelect';
import AddStaff from './AddStaff';

export default async function ManageStaff() {
    const session = await getSession();
    if (!session || session.user.role !== 'CEO') redirect('/login');

    await connectDB();
    const users = await User.find().sort({ role: -1, createdAt: -1 }).lean() as any[];

    return (
        <div className="flex h-screen bg-dark">
            {/* Sidebar */}
            <aside className="w-64 glass-panel border-0 border-r border-glass flex flex-col m-4 rounded-xl">
                <div className="p-6 border-b border-glass">
                    <h2 className="text-xl font-bold gradient-text">NEXUS ERP</h2>
                    <p className="text-sm text-muted mt-1">CEO Portal</p>
                </div>
                <nav className="flex-1 p-4 flex flex-col gap-2">
                    <Link href="/dashboard/ceo" className="btn btn-secondary justify-start"><LayoutDashboard size={20} /> Overview</Link>
                    <Link href="/dashboard/ceo/requests" className="btn btn-secondary justify-start"><ShoppingBag size={20} /> Requests</Link>
                    <Link href="/dashboard/ceo/bookings" className="btn btn-secondary justify-start"><CalendarCheck size={20} /> All Bookings</Link>
                    <Link href="/dashboard/ceo/staff" className="btn btn-primary justify-start"><Users size={20} /> Manage Staff</Link>
                </nav>
                <div className="p-4 border-t border-glass">
                    <a href="/api/auth/logout" className="btn btn-secondary w-full justify-start text-danger"><LogOut size={20} /> Logout</a>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto w-full">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold">Manage Users & Staff</h1>
                    <p className="text-muted mt-2">Adjust roles and manage access for all users registered in Nexus Gamehouse.</p>
                </header>

                <AddStaff />

                <div className="glass-panel w-full rounded-xl overflow-hidden">
                    <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                        <thead>
                            <tr className="border-b border-glass" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                <th className="p-4 font-semibold text-muted">Name</th>
                                <th className="p-4 font-semibold text-muted">Email</th>
                                <th className="p-4 font-semibold text-muted">Joined Date</th>
                                <th className="p-4 font-semibold text-muted">Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id.toString()} className="border-b border-glass hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                                    <td className="p-4 font-medium">{user.name} {user._id.toString() === session.user.id && <span className="text-xs text-primary ml-2 bg-primary bg-opacity-20 px-2 py-1 rounded-full">You</span>}</td>
                                    <td className="p-4 text-muted">{user.email}</td>
                                    <td className="p-4 text-muted text-sm">{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4">
                                        {user._id.toString() === session.user.id ? (
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full bg-primary bg-opacity-20 text-primary uppercase`}>
                                                {user.role}
                                            </span>
                                        ) : (
                                            <RoleSelect userId={user._id.toString()} currentRole={user.role} />
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
