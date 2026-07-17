'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBag, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function NewRequestPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [estimatedCost, setEstimatedCost] = useState('');
    const [reason, setReason] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ itemName, quantity, estimatedCost: Number(estimatedCost), reason }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to submit request');

            router.push('/dashboard/staff');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-dark">
            <main className="flex-1 p-8 overflow-y-auto w-full flex flex-col justify-center items-center">
                <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '2.5rem' }}>

                    <div className="flex items-center gap-2 mb-6">
                        <Link href="/dashboard/staff" className="btn btn-secondary p-2"><ArrowRight size={20} style={{ transform: 'rotate(180deg)' }} /></Link>
                        <h2 className="text-2xl font-bold ml-2">New Purchase Request</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        {error && <div className="p-3 bg-danger bg-opacity-10 border border-danger text-danger rounded-lg text-center text-sm">{error}</div>}

                        <div>
                            <label className="block mb-2 text-sm text-muted">Item Name</label>
                            <input type="text" required value={itemName} onChange={e => setItemName(e.target.value)} className="input-field" placeholder="e.g. DualSense Controller" />
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block mb-2 text-sm text-muted">Quantity</label>
                                <input type="number" min="1" required value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="input-field" />
                            </div>
                            <div className="flex-1">
                                <label className="block mb-2 text-sm text-muted">Estimated Cost ($)</label>
                                <input type="number" step="0.01" min="0" required value={estimatedCost} onChange={e => setEstimatedCost(e.target.value)} className="input-field" placeholder="0.00" />
                            </div>
                        </div>

                        <div>
                            <label className="block mb-2 text-sm text-muted">Reason for Request</label>
                            <textarea required value={reason} onChange={e => setReason(e.target.value)} className="input-field" rows={4} placeholder="Why is this item needed for the gamehouse..." />
                        </div>

                        <button type="submit" disabled={loading} className="btn btn-primary w-full mt-2">
                            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Submit Request to CEO'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}
