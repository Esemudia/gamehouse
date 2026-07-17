import Link from 'next/link';
import { Gamepad2, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="page-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', justifyContent: 'center' }}>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div className="flex items-center gap-2">
          <Gamepad2 size={32} color="var(--primary)" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>NEXUS <span className="gradient-text">GAMEHOUSE</span></h1>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/login" className="btn btn-secondary">Login</Link>
          <Link href="/book" className="btn btn-primary">Book Now</Link>
        </nav>
      </header>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <h2 style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem', maxWidth: '800px' }}>
          Level Up Your Experience with <span className="gradient-text">Premium Gaming</span>
        </h2>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '600px' }}>
          Book your gaming console, PC station, or VR arena from the comfort of your home. Real-time availability, instant online payments, and VIP treatment.
        </p>

        <div className="flex gap-4 mb-8">
          <Link href="/book" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Book Your Session <ArrowRight size={20} />
          </Link>
          <Link href="#features" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Explore Features
          </Link>
        </div>

        <div className="flex gap-6 mt-8" id="features" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>

          <div className="glass-panel" style={{ padding: '2rem', flex: '1 1 300px', maxWidth: '350px', textAlign: 'left' }}>
            <Calendar size={32} color="var(--accent)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Instant Booking</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Choose your date, time, and preferred gaming station. See real-time availability and confirm instantly.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', flex: '1 1 300px', maxWidth: '350px', textAlign: 'left' }}>
            <ShieldCheck size={32} color="var(--success)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Secure Payments</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Pay online securely with your preferred payment method. Fast, encrypted, and hassle-free.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', flex: '1 1 300px', maxWidth: '350px', textAlign: 'left' }}>
            <Gamepad2 size={32} color="var(--warning)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Premium Hardware</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Enjoy next-gen consoles, high-refresh-rate monitors, and top-tier gaming PCs in ultimate comfort.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
