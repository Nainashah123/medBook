import { doctors, specialties } from '@/lib/data';
import DoctorCard from '@/components/DoctorCard';
import { Search } from 'lucide-react';

export const metadata = {
  title: 'Find a Doctor — MedBook',
  description: 'Browse 2,500+ verified doctors across UAE. Filter by specialty, city, fees, and book instantly.',
};

export default function DoctorsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Find Your Doctor</h1>
          <p>2,500+ verified specialists. Book in-clinic or video appointments instantly.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="filter-bar">
            <input className="filter-input" placeholder="🔍  Search by name or specialty" />
            <select className="filter-input">
              <option>All Specialties</option>
              {specialties.map(s => <option key={s.id}>{s.name}</option>)}
            </select>
            <select className="filter-input">
              <option>All Cities</option>
              <option>Dubai</option>
              <option>Abu Dhabi</option>
              <option>Sharjah</option>
              <option>Ajman</option>
            </select>
            <button className="btn btn-primary"><Search size={14} /> Filter</button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
              Showing <strong style={{ color: 'var(--text)' }}>{doctors.length}</strong> doctors
            </p>
            <select className="filter-input" style={{ maxWidth: 200 }}>
              <option>Sort: Highest Rated</option>
              <option>Most Experienced</option>
              <option>Lowest Fee</option>
              <option>Available Today</option>
            </select>
          </div>

          <div className="doctors-grid">
            {doctors.map(d => <DoctorCard key={d.id} doctor={d} />)}
          </div>
        </div>
      </section>
    </>
  );
}
