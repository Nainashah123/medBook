import Link from 'next/link';
import { notFound } from 'next/navigation';
import { doctors, getDoctor } from '@/lib/data';
import { Star, Clock, Award, Video, MapPin, ShieldCheck, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';

export function generateStaticParams() {
  return doctors.map(d => ({ id: d.id }));
}

export function generateMetadata({ params }) {
  const d = getDoctor(params.id);
  if (!d) return { title: 'Doctor not found' };
  return {
    title: `${d.name} — ${d.specialty} | MedBook`,
    description: d.bio,
  };
}

export default function DoctorDetailPage({ params }) {
  const doctor = getDoctor(params.id);
  if (!doctor) notFound();

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = [12, 13, 14, 15, 16, 17, 18];
  const times = ['09:00 AM', '10:30 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:30 PM', '04:15 PM', '05:30 PM'];

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <div style={{ marginBottom: 20, fontSize: 14, color: 'var(--text-muted)' }}>
            <Link href="/" style={{ color: 'var(--primary)' }}>Home</Link>
            {' / '}
            <Link href="/doctors" style={{ color: 'var(--primary)' }}>Doctors</Link>
            {' / '}{doctor.name}
          </div>
          <div className="detail-grid">
            <div>
              <div className="detail-card">
                <div className="detail-row">
                  <div className="detail-avatar">{doctor.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--bg-mint)', color: 'var(--primary-dark)', padding: '4px 10px', borderRadius: 100, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
                      <ShieldCheck size={12} /> Verified Doctor
                    </div>
                    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, letterSpacing: '-0.5px' }}>
                      {doctor.name}
                    </h1>
                    <p style={{ color: 'var(--text-soft)', fontSize: 16, marginTop: 4 }}>{doctor.specialty}</p>
                    <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
                      <div className="doc-rating">
                        <Star size={12} fill="currentColor" /> {doctor.rating} ({doctor.reviews} reviews)
                      </div>
                      <span style={{ fontSize: 13, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Award size={14} /> {doctor.experience}+ years experience
                      </span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 15, color: 'var(--text-soft)', marginTop: 16 }}>{doctor.bio}</p>
              </div>

              <div className="detail-card" style={{ marginTop: 20 }}>
                <h2>Qualifications & Credentials</h2>
                <ul className="qual-list">
                  {doctor.qualifications.map((q, i) => <li key={i}>{q}</li>)}
                </ul>
              </div>

              <div className="detail-card" style={{ marginTop: 20 }}>
                <h2>Clinic Information</h2>
                <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                  <div style={{ width: 44, height: 44, background: 'var(--bg-mint)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{doctor.clinic}</div>
                    <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{doctor.city}, UAE</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="detail-card booking-card">
                <h2>Book an Appointment</h2>
                <div className="tab-row">
                  <div className="tab active"><Video size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Video</div>
                  <div className="tab"><MapPin size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> In-Clinic</div>
                </div>

                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-soft)', marginBottom: 10 }}>
                  Select a date
                </div>
                <div className="day-row">
                  {days.slice(0, 4).map((d, i) => (
                    <div key={i} className={`day-chip ${i === 1 ? 'active' : ''}`}>
                      <div className="day-name">{d}</div>
                      <div className="day-num">{dates[i]}</div>
                    </div>
                  ))}
                </div>
                <div className="day-row">
                  {days.slice(4).map((d, i) => (
                    <div key={i} className="day-chip">
                      <div className="day-name">{d}</div>
                      <div className="day-num">{dates[i + 4]}</div>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-soft)', marginBottom: 10, marginTop: 16 }}>
                  Available time slots
                </div>
                <div className="time-row">
                  {times.slice(0, 4).map((t, i) => (
                    <div key={i} className={`time-chip ${i === 2 ? 'active' : ''}`}>{t}</div>
                  ))}
                </div>
                <div className="time-row">
                  {times.slice(4).map((t, i) => (
                    <div key={i} className="time-chip">{t}</div>
                  ))}
                </div>

                <div style={{ background: 'var(--bg-soft)', padding: 16, borderRadius: 10, marginTop: 16, marginBottom: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 14, color: 'var(--text-soft)' }}>Consultation Fee</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, color: 'var(--primary-dark)' }}>
                      AED {doctor.fee}
                    </span>
                  </div>
                </div>

                <Link href={`/appointment?doctor=${doctor.id}`} className="book-btn">
                  <Calendar size={16} /> Confirm Booking <ArrowRight size={14} />
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 14, fontSize: 12, color: 'var(--text-muted)' }}>
                  <CheckCircle2 size={14} color="var(--primary)" /> Free cancellation up to 2 hours before
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
