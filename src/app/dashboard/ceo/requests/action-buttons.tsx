'use client';

import { useState } from 'react';
import { Check, X, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ActionButtons({ id }: { id: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState<string | null>(null);

    const handleAction = async (status: 'APPROVED' | 'REJECTED') => {
        setLoading(status);
        try {
            const res = await fetch(`/api/requests/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                router.refresh();
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="flex gap-2 justify-end">
            <button
                onClick={() => handleAction('APPROVED')}
                disabled={!!loading}
                className="btn bg-[rgba(16,185,129,0.1)] text-success border border-[rgba(16,185,129,0.2)] hover:bg-[rgba(16,185,129,0.2)] p-2"
                title="Approve"
            >
                {loading === 'APPROVED' ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
            </button>
            <button
                onClick={() => handleAction('REJECTED')}
                disabled={!!loading}
                className="btn bg-[rgba(239,68,68,0.1)] text-danger border border-[rgba(239,68,68,0.2)] hover:bg-[rgba(239,68,68,0.2)] p-2"
                title="Reject"
            >
                {loading === 'REJECTED' ? <Loader2 size={16} className="animate-spin" /> : <X size={16} />}
            </button>
        </div>
    );
}
