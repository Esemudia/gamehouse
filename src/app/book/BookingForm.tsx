'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar as CalendarIcon, Clock, Gamepad2, ArrowRight, Loader2, Monitor, Tv, Headset, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function BookingForm({ isAuthenticated }: { isAuthenticated: boolean }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [gameType, setGameType] = useState('PS5 Station');
    const [guestName, setGuestName] = useState('');
    const [guestEmail, setGuestEmail] = useState('');

    const options = [
        { id: 'PS5 Station', price: 15, icon: Tv, desc: 'Next-gen console gaming on a 4K OLED.' },
        { id: 'PC Gaming Arena', price: 20, icon: Monitor, desc: 'High-end RTX rigs with 240Hz monitors.' },
        { id: 'VR Room', price: 30, icon: Headset, desc: 'Immersive room-scale virtual reality.' },
    ];

    const selectedPrice = options.find(o => o.id === gameType)?.price || 0;

    const handleBook = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ date, time, gameType, amount: selectedPrice, guestName, guestEmail }),
            });

            const data = await res.json();

            if (!res.ok) {
                if (res.status === 401) {
                    router.push('/login');
                    return;
                }
                throw new Error(data.error || 'Failed to book');
            }

            setSuccess(true);
            setTimeout(() => router.push(isAuthenticated ? '/dashboard/customer' : '/login'), 2000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="page-container flex items-center justify-center animate-fade-in" style={{ minHeight: '100vh' }}>
                <div className="glass-panel text-center py-16 px-12" style={{ maxWidth: '500px', width: '100%' }}>
                    <div className="inline-flex p-6 bg-success rounded-full bg-opacity-20 mb-6 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                        <CheckCircle2 size={64} color="var(--success)" />
                    </div>
                    <h3 className="text-3xl font-extrabold mb-3">Booking Confirmed!</h3>
                    <p className="text-muted text-lg">Your station is locked in. Redirecting to {isAuthenticated ? 'your player dashboard' : 'login'}...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container flex flex-col items-center justify-center py-12 px-4 animate-fade-in" style={{ minHeight: '100vh' }}>
            <div className="w-full max-w-5xl">

                <div className="flex items-center gap-4 mb-10">
                    <Link href="/dashboard/customer" className="p-3 bg-glass border border-glass rounded-xl hover:bg-glass-hover transition-colors">
                        <ArrowRight size={24} style={{ transform: 'rotate(180deg)' }} className="text-white text-opacity-70" />
                    </Link>
                    <div>
                        <h2 className="text-4xl font-extrabold gradient-text">Book a Session</h2>
                        <p className="text-muted text-lg mt-1">Select your station, date, and secure your slot.</p>
                    </div>
                </div>

                <form onSubmit={handleBook} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Station Selection */}
                    <div className="lg:col-span-2 space-y-6">
                        <h3 className="text-2xl font-bold flex items-center gap-2 mb-4">
                            <Gamepad2 className="text-primary" size={28} /> Choose your Station
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {options.map((opt) => {
                                const Icon = opt.icon;
                                const isSelected = gameType === opt.id;
                                return (
                                    <div
                                        key={opt.id}
                                        onClick={() => setGameType(opt.id)}
                                        className={`glass-panel p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 ${isSelected
                                            ? 'border-2 border-primary shadow-[0_0_25px_rgba(99,102,241,0.3)] bg-primary bg-opacity-10'
                                            : 'border border-glass hover:bg-white hover:bg-opacity-5'
                                            }`}
                                    >
                                        <div className={`p-4 rounded-xl inline-block mb-4 transition-colors ${isSelected ? 'bg-primary text-white' : 'bg-white bg-opacity-10 text-muted'}`}>
                                            <Icon size={32} />
                                        </div>
                                        <h4 className="text-xl font-bold mb-2">{opt.id}</h4>
                                        <p className="text-sm text-muted mb-4">{opt.desc}</p>
                                        <div className="text-2xl font-black text-success mt-auto">
                                            ${opt.price}<span className="text-sm text-muted font-medium">/hr</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {error && <div className="p-4 bg-danger bg-opacity-10 border border-danger text-danger rounded-xl text-center text-lg">{error}</div>}
                    </div>

                    {/* Right Column: Time & Checkout */}
                    <div className="space-y-6">
                        <div className="glass-panel p-8 rounded-2xl border border-glass sticky top-8">
                            <h3 className="text-2xl font-bold flex items-center gap-2 mb-6">
                                <Clock className="text-primary" size={28} /> Schedule
                            </h3>

                            <div className="space-y-5">
                                {!isAuthenticated && (
                                    <>
                                        <div>
                                            <label className="flex items-center gap-2 mb-2 font-medium text-white">Full Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={guestName}
                                                onChange={e => setGuestName(e.target.value)}
                                                className="input-field w-full text-lg p-3"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="flex items-center gap-2 mb-2 font-medium text-white">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                value={guestEmail}
                                                onChange={e => setGuestEmail(e.target.value)}
                                                className="input-field w-full text-lg p-3"
                                                placeholder="john@gamehouse.com"
                                            />
                                        </div>
                                    </>
                                )}
                                <div>
                                    <label className="flex items-center gap-2 mb-2 font-medium text-white"><CalendarIcon size={18} className="text-muted" /> Select Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={date}
                                        onChange={e => setDate(e.target.value)}
                                        className="input-field w-full text-lg p-3"
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 mb-2 font-medium text-white"><Clock size={18} className="text-muted" /> Select Arrival Time</label>
                                    <input
                                        type="time"
                                        required
                                        value={time}
                                        onChange={e => setTime(e.target.value)}
                                        className="input-field w-full text-lg p-3"
                                    />
                                </div>
                            </div>

                            <hr className="border-glass my-6" />

                            <div className="flex justify-between items-end mb-6">
                                <span className="font-semibold text-muted text-lg">Total Cost</span>
                                <span className="text-4xl font-extrabold text-success">${selectedPrice}</span>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn btn-primary w-full py-4 text-lg font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                            >
                                {loading ? <Loader2 className="animate-spin mx-auto" size={24} /> : 'Confirm & Pay Securely'}
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
}
