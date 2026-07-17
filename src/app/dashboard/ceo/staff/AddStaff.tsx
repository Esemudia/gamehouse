'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, UserPlus, X, Loader2 } from 'lucide-react';

export default function AddStaff() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role: 'STAFF' }),
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || 'Failed to create staff');
            }

            setIsOpen(false);
            setName('');
            setEmail('');
            setPassword('');
            router.refresh(); // Refresh CEO dashboard so the new staff member visually appears
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mb-8">
            {!isOpen ? (
                <button onClick={() => setIsOpen(true)} className="btn btn-primary">
                    <UserPlus size={20} /> Add New Staff Member
                </button>
            ) : (
                <div className="glass-panel p-6 rounded-xl animate-fade-in w-full max-w-2xl border border-primary">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold flex items-center gap-2"><UserPlus size={24} className="text-primary" /> Create Staff Account</h2>
                        <button onClick={() => setIsOpen(false)} className="text-muted hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {error && <div className="p-3 bg-danger bg-opacity-10 border border-danger text-danger rounded-lg text-sm">{error}</div>}

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm text-muted block mb-1">Full Name</label>
                                <input type="text" required value={name} onChange={e => setName(e.target.value)} className="input-field w-full" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="text-sm text-muted block mb-1">Email Address</label>
                                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="input-field w-full" placeholder="john@gamehouse.com" />
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-muted block mb-1">Temporary Password</label>
                            <input type="text" required value={password} onChange={e => setPassword(e.target.value)} className="input-field w-full font-mono" placeholder="password123" />
                        </div>

                        <div className="flex justify-end mt-2 gap-2">
                            <button type="button" onClick={() => setIsOpen(false)} className="btn btn-secondary">Cancel</button>
                            <button type="submit" disabled={loading} className="btn bg-primary text-white flex items-center gap-2">
                                {loading ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />} Create Account
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
