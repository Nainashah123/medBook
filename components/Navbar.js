import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link href="/" className="logo">
          <span className="logo-dot">M</span>
          MedBook
        </Link>
        <nav className="nav-links">
          <Link href="/doctors">Find a Doctor</Link>
          <Link href="/#specialties">Specialties</Link>
          <Link href="/about">About</Link>
          <Link href="/for-doctors">For Doctors</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="nav-cta">
          <Link href="/for-doctors" className="btn btn-ghost">List Your Practice</Link>
          <Link href="/doctors" className="btn btn-primary">Book Now</Link>
        </div>
      </div>
    </header>
  );
}
