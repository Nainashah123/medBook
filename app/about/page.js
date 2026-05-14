export const metadata = { title: 'About — MedBook' };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Healthcare for everyone</h1>
          <p>We're on a mission to make quality healthcare accessible, transparent, and affordable for every family.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>Our Mission</h2>
            <p>
              MedBook was founded with a simple belief: booking a doctor should be as easy as
              ordering food. We saw families waiting hours in clinics, juggling phone calls,
              and struggling to find the right specialist. We decided to fix that.
            </p>
            <p>
              Today, MedBook connects thousands of patients with verified doctors across UAE.
              From skin consultations to mental health support, from routine checkups to
              specialist surgeries — we make healthcare simple, transparent, and just one tap away.
            </p>
            <h2>What we believe</h2>
            <p>
              <strong>Verified care.</strong> Every doctor on MedBook is verified by their
              respective medical council. No exceptions.
            </p>
            <p>
              <strong>Real reviews.</strong> Only patients who actually consulted can leave a
              review. No fake ratings, no paid placements.
            </p>
            <p>
              <strong>Transparent pricing.</strong> See consultation fees upfront. No hidden
              charges, no surprises.
            </p>
            <p>
              <strong>Your records, your control.</strong> All your prescriptions and reports
              stay in your account, organized and accessible whenever you need them.
            </p>
            <h2>Trusted by 50,000+ patients</h2>
            <p>
              We've served over 50,000 families across UAE, with 2,500+ verified doctors on the
              platform and an average patient satisfaction score of 4.8/5. And we're just getting started.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
