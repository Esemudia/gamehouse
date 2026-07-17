'use client';

import { useState } from 'react';
import { Search, CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function VerifyBooking() {
    const [bookingCode, setBookingCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        try {
            const res = await fetch('/api/bookings/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bookingCode }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Verification failed');
            }

            setResult(data.booking);
            setBookingCode('');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-panel p-8 rounded-xl max-w-2xl">
            <h2 className="text-2xl font-bold mb-6">Verify Booking Code</h2>

            <form onSubmit={handleVerify} className="flex gap-4 mb-8">
                <input
                    type="text"
                    value={bookingCode}
                    onChange={(e) => setBookingCode(e.target.value.toUpperCase())}
                    placeholder="Enter 6-character code"
                    className="input-field flex-1 font-mono text-lg uppercase tracking-widest"
                    maxLength={6}
                    required
                />
                <button type="submit" disabled={loading} className="btn btn-primary whitespace-nowrap">
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />} Verify
                </button>
            </form>

            {error && (
                <div className="p-4 bg-danger bg-opacity-10 border border-danger text-danger rounded-lg flex items-center gap-3">
                    <XCircle size={24} />
                    <span>{error}</span>
                </div>
            )}

            {result && (
                <div className="p-6 border border-glass rounded-xl bg-[rgba(16,185,129,0.05)] border-success">
                    <div className="flex items-center gap-3 text-success mb-6">
                        <CheckCircle size={28} />
                        <h3 className="text-xl font-bold">Booking Verified Successfully</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-sm text-muted block mb-1">Customer</span>
                            <span className="font-semibold">{result.customerId?.name || 'Unknown'}</span>
                        </div>
                        <div>
                            <span className="text-sm text-muted block mb-1">Game Type</span>
                            <span className="font-semibold">{result.gameType}</span>
                        </div>
                        <div>
                            <span className="text-sm text-muted block mb-1">Date & Time</span>
                            <span className="font-semibold">{result.date} at {result.time}</span>
                        </div>
                        <div>
                            <span className="text-sm text-muted block mb-1">Session Code</span>
                            <span className="font-mono text-primary font-bold tracking-widest">{result.bookingCode}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
