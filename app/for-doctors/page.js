import Link from 'next/link';
import { CheckCircle2, Calendar, Users, BarChart3, FileText, CreditCard, ArrowRight } from 'lucide-react';

export const metadata = { title: 'For Doctors — MedBook' };

export default function ForDoctorsPage() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <span className="hero-tag-dot"></span>
              Join 2,500+ doctors on MedBook
            </div>
            <h1>Grow your practice <span className="accent">digitally</span></h1>
            <p>
              Let thousands of patients find and book appointments with you. Fully digitize
              your practice with our practice-management software — schedule, EMR, payments, all in one.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-primary">Request a Demo <ArrowRight size={14} /></Link>
              <Link href="/contact" className="btn btn-outline">Talk to Sales</Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">2,500+</div>
                <div className="hero-stat-label">Doctors Onboarded</div>
              </div>
              <div>
                <div className="hero-stat-num">50k+</div>
                <div className="hero-stat-label">Patients Reached</div>
              </div>
              <div>
                <div className="hero-stat-num">4.8★</div>
                <div className="hero-stat-label">Doctor App Rating</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', color: 'white', padding: 20, borderRadius: 12, marginBottom: 16 }}>
                <div style={{ fontSize: 13, opacity: 0.85 }}>This week's earnings</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 32, marginTop: 4 }}>AED 24,300</div>
                <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>↑ 18% from last week</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{ background: 'var(--bg-soft)', padding: 14, borderRadius: 10 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Today</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--primary-dark)' }}>12</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Appointments</div>
                </div>
                <div style={{ background: 'var(--bg-soft)', padding: 14, borderRadius: 10 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Rating</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--primary-dark)' }}>4.9 ★</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>This month</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">myPractice by MedBook</div>
            <h2 className="section-title">Everything you need to run your practice</h2>
          </div>
          <div className="features-grid">
            {[
              { I: Calendar, t: 'Smart Scheduling', d: 'Manage your availability across multiple clinics. Patients book real-time slots.' },
              { I: FileText, t: 'Digital EMR', d: 'Maintain patient records, write prescriptions, track history — all paperless.' },
              { I: Users, t: 'Patient Management', d: 'Complete patient profiles with allergies, history, vitals, and past visits.' },
              { I: CreditCard, t: 'Payments & Payouts', d: 'Auto-collect consultation fees. Settle weekly to your bank account.' },
              { I: BarChart3, t: 'Practice Analytics', d: 'Daily, monthly, yearly insights into your patients, revenue, and ratings.' },
              { I: CheckCircle2, t: 'Auto Reminders', d: 'Patients get SMS, push, and email reminders. Fewer no-shows.' },
            ].map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon"><f.I size={26} /></div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="cta-banner">
          <h2>Ready to grow your practice?</h2>
          <p>Join MedBook today. Setup takes less than 10 minutes. No credit card required.</p>
          <Link href="/contact" className="btn">Get Started Free <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
