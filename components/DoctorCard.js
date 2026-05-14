import Link from 'next/link';
import { Star, Clock, Award, Video, MapPin, ShieldCheck } from 'lucide-react';

export default function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <div className="verified-badge">
        <ShieldCheck size={12} /> Verified
      </div>
      <div className="doctor-card-head">
        <div className="doc-avatar">{doctor.initials}</div>
        <div className="doctor-card-info">
          <h3>{doctor.name}</h3>
          <p>{doctor.specialty}</p>
          <div className="doc-rating" style={{ marginTop: 8 }}>
            <Star size={12} fill="currentColor" /> {doctor.rating} ({doctor.reviews})
          </div>
        </div>
      </div>

      <div className="doctor-meta">
        <div className="meta-item">
          <div className="meta-num"><Award size={14} style={{ display: 'inline', marginRight: 2 }}/>{doctor.experience}+</div>
          <div className="meta-label">Years Exp</div>
        </div>
        <div className="meta-item">
          <div className="meta-num"><Clock size={14} style={{ display: 'inline', marginRight: 2 }}/>{doctor.waitTime}m</div>
          <div className="meta-label">Wait Time</div>
        </div>
        <div className="meta-item">
          <div className="meta-num"><MapPin size={14} style={{ display: 'inline', marginRight: 2 }}/></div>
          <div className="meta-label">{doctor.city}</div>
        </div>
      </div>

      <div className="doctor-fee">
        <span className="fee-label">Consultation Fee</span>
        <span className="fee-amount">AED {doctor.fee}</span>
      </div>

      <div className="doctor-actions">
        {doctor.video && (
          <Link href={`/doctor/${doctor.id}`} className="action-btn action-video">
            <Video size={14} /> Video
          </Link>
        )}
        <Link href={`/doctor/${doctor.id}`} className="action-btn action-clinic">
          <MapPin size={14} /> Clinic
        </Link>
      </div>
    </div>
  );
}
