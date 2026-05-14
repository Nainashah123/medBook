import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <span className="logo-dot">M</span>
              MedBook
            </Link>
            <p>
              Empowering patients by making healthcare accessible, transparent, and affordable.
              Book trusted doctors, video consultations, and lab tests — all in one place.
            </p>
          </div>
          <div className="footer-col">
            <h4>For Patients</h4>
            <ul>
              <li><Link href="/doctors">Find a Doctor</Link></li>
              <li><Link href="/doctors">Video Consultation</Link></li>
              <li><Link href="/doctors">Book Lab Tests</Link></li>
              <li><Link href="/about">Patient Reviews</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>For Doctors</h4>
            <ul>
              <li><Link href="/for-doctors">List Your Practice</Link></li>
              <li><Link href="/for-doctors">Practice Management</Link></li>
              <li><Link href="/for-doctors">Patient Records</Link></li>
              <li><Link href="/contact">Support</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/about">Careers</Link></li>
              <li><Link href="/about">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 MedBook. All rights reserved.</span>
          <span>Designed & Built by Nexsys Technologies LLC</span>
        </div>
      </div>
    </footer>
  );
}
