import Link from 'next/link';
import { Search, MapPin, Calendar, Video, FileText, Beaker, Pill, Heart, Users, ShieldCheck, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { doctors, specialties } from '@/lib/data';
import DoctorCard from '@/components/DoctorCard';

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <span className="hero-tag-dot"></span>
              Trusted by 50,000+ patients across UAE
            </div>
            <h1>
              Find & book <span className="accent">trusted doctors</span> instantly
            </h1>
            <p>
              Book appointments with verified doctors across 100+ specialties. Video
              consultations, lab tests, and digital health records — all in one place.
            </p>
            <div className="hero-search">
              <input type="text" placeholder="🔍  Search doctor, specialty, condition..." />
              <input type="text" placeholder="📍  Your city" defaultValue="Dubai" />
              <Link href="/doctors" className="btn btn-primary"><Search size={16} /> Search</Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">2,500+</div>
                <div className="hero-stat-label">Verified Doctors</div>
              </div>
              <div>
                <div className="hero-stat-num">100+</div>
                <div className="hero-stat-label">Specialties</div>
              </div>
              <div>
                <div className="hero-stat-num">50k+</div>
                <div className="hero-stat-label">Happy Patients</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-blob"></div>
            <div className="hero-card">
              <div className="hero-card-doc">
                <div className="doc-avatar">AM</div>
                <div>
                  <div className="doc-name">Dr. Aisha Malik</div>
                  <div className="doc-spec">Dermatologist • 12 yrs exp</div>
                  <div className="doc-rating">
                    <Star size={12} fill="currentColor" /> 4.9 (1,240 reviews)
                  </div>
                </div>
              </div>
              <div className="hero-card-slot">
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-soft)' }}>
                  Available slots today
                </div>
                <div className="slot-row">
                  <span className="slot-chip">10:00 AM</span>
                  <span className="slot-chip active">11:30 AM</span>
                  <span className="slot-chip">2:00 PM</span>
                  <span className="slot-chip">4:15 PM</span>
                </div>
              </div>
              <button className="hero-card-cta">
                <Video size={14} /> Book Video Consultation — AED 2,500
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SPECIALTIES ===== */}
      <section className="section" id="specialties">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Browse by Specialty</div>
            <h2 className="section-title">Find the right specialist</h2>
            <p className="section-sub">
              Choose from 100+ medical specialties and book with top-rated doctors near you.
            </p>
          </div>
          <div className="spec-grid">
            {specialties.map(s => (
              <Link href="/doctors" key={s.id} className="spec-card">
                <div className="spec-icon">{s.icon}</div>
                <div className="spec-name">{s.name}</div>
                <div className="spec-count">{s.count} doctors</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TOP DOCTORS ===== */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Top Rated</div>
            <h2 className="section-title">Highly recommended doctors</h2>
            <p className="section-sub">
              Hand-picked specialists with verified credentials, strong patient reviews, and proven track records.
            </p>
          </div>
          <div className="doctors-grid">
            {doctors.slice(0, 4).map(d => <DoctorCard key={d.id} doctor={d} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link href="/doctors" className="btn btn-outline">
              View All Doctors <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Simple Process</div>
            <h2 className="section-title">How MedBook works</h2>
            <p className="section-sub">Book your doctor in 4 easy steps. No more long queues or phone calls.</p>
          </div>
          <div className="steps-grid">
            {[
              { n: 1, t: 'Search Doctor', d: 'Find doctors by specialty, location, or condition' },
              { n: 2, t: 'Pick a Slot', d: 'View real-time availability and choose your preferred time' },
              { n: 3, t: 'Confirm Booking', d: 'Pay securely and receive instant confirmation' },
              { n: 4, t: 'Consult', d: 'Visit the clinic or join the video call from anywhere' },
            ].map(s => (
              <div className="step-card" key={s.n}>
                <div className="step-num">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section features-section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Why MedBook</div>
            <h2 className="section-title">Healthcare, reimagined</h2>
            <p className="section-sub">Everything you need to manage your health, in one beautifully simple app.</p>
          </div>
          <div className="features-grid">
            {[
              { I: Video, t: 'Video Consultations', d: 'Connect with doctors instantly through secure HD video calls from your home.' },
              { I: Calendar, t: 'Instant Booking', d: 'No phone calls or waiting. Book confirmed appointments in seconds.' },
              { I: Beaker, t: 'Lab Tests at Home', d: 'Book lab tests with home sample collection from accredited partner labs.' },
              { I: FileText, t: 'Digital Records', d: 'All your prescriptions and reports saved securely, accessible anytime.' },
              { I: ShieldCheck, t: 'Verified Doctors', d: 'Every doctor is verified by medical councils. Real reviews from real patients.' },
              { I: Heart, t: 'Family Profiles', d: 'Manage health records for parents, spouse, and children — all in one account.' },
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

      {/* ===== CTA BANNER ===== */}
      <section className="container">
        <div className="cta-banner">
          <h2>Your health, one tap away</h2>
          <p>Download MedBook and start booking your appointments today. Available on iOS and Android.</p>
          <Link href="/doctors" className="btn">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
