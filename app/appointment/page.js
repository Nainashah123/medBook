import Link from 'next/link';
import { CheckCircle2, Calendar, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Booking Confirmed — MedBook' };

export default function AppointmentPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 size={36} />
          </div>
          <h2>Appointment Confirmed!</h2>
          <p style={{ color: 'var(--text-soft)', marginBottom: 24 }}>
            Your booking has been successfully confirmed. You'll receive an SMS and email
            confirmation shortly with all the details.
          </p>
          <div style={{ background: 'var(--bg-soft)', borderRadius: 12, padding: 20, textAlign: 'left', marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed var(--border)' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Booking ID</span>
              <span style={{ fontWeight: 700 }}>#MB-2026-08412</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed var(--border)' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Doctor</span>
              <span style={{ fontWeight: 700 }}>Dr. Aisha Malik</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dashed var(--border)' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Date & Time</span>
              <span style={{ fontWeight: 700 }}>13 May, 11:00 AM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Mode</span>
              <span style={{ fontWeight: 700 }}>Video Consultation</span>
            </div>
          </div>
          <Link href="/" className="btn btn-primary">
            Back to Home <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
