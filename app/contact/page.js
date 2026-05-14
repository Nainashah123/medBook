import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata = { title: 'Contact — MedBook' };

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Get in touch</h1>
          <p>Questions, feedback, or partnership opportunities — we'd love to hear from you.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, maxWidth: 980, margin: '0 auto' }}>
            {[
              { I: Mail, t: 'Email Us', v: 'hello@medbook.app', s: 'We respond within 24 hours' },
              { I: Phone, t: 'Call Us', v: '+971 4 123 4567', s: 'Mon–Sat, 9am to 9pm' },
              { I: MapPin, t: 'Visit Us', v: 'Dubai Internet City', s: 'Building 5, Office 203' },
            ].map((c, i) => (
              <div key={i} className="feature-card" style={{ textAlign: 'center' }}>
                <div className="feature-icon" style={{ margin: '0 auto 20px' }}><c.I size={26} /></div>
                <h3>{c.t}</h3>
                <p style={{ fontWeight: 700, color: 'var(--text)', margin: '8px 0 4px' }}>{c.v}</p>
                <p style={{ fontSize: 13 }}>{c.s}</p>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: 600, margin: '60px auto 0', background: 'white', padding: 40, borderRadius: 14, border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, marginBottom: 8 }}>
              Send us a message
            </h2>
            <p style={{ color: 'var(--text-soft)', marginBottom: 24, fontSize: 15 }}>
              Fill out the form and our team will get back to you shortly.
            </p>
            <div style={{ display: 'grid', gap: 16 }}>
              <input className="filter-input" placeholder="Your name" />
              <input className="filter-input" placeholder="Email address" type="email" />
              <input className="filter-input" placeholder="Phone number" />
              <textarea className="filter-input" placeholder="Your message..." rows={5} style={{ resize: 'vertical', fontFamily: 'inherit' }} />
              <button className="btn btn-primary" style={{ justifyContent: 'center' }}>Send Message</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
