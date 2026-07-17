'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function RoleSelect({ userId, currentRole }: { userId: string, currentRole: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newRole = e.target.value;
        if (newRole === currentRole) return;

        // Confirm before changing to or from STAFF
        if (!confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
            e.target.value = currentRole;
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/users/${userId}/role`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to update user role');
            }

            router.refresh(); // Refresh page to reflect new roles throughout SSR components
        } catch (error: any) {
            alert(error.message);
            e.target.value = currentRole;
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center gap-2">
            <select
                disabled={loading}
                defaultValue={currentRole}
                onChange={handleChange}
                className="input-field cursor-pointer !py-1 !px-2 text-sm"
                style={{ appearance: 'none', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}
            >
                <option value="CUSTOMER" style={{ background: 'var(--bg-dark)' }}>CUSTOMER</option>
                <option value="STAFF" style={{ background: 'var(--bg-dark)' }}>STAFF</option>
                <option value="CEO" style={{ background: 'var(--bg-dark)' }}>CEO</option>
            </select>
            {loading && <Loader2 size={16} className="animate-spin text-primary" />}
        </div>
    );
}
