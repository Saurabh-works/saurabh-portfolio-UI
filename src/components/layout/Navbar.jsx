import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { personalInfo } from '../../data/siteContent';

const navItems = [
  { label: 'Home', href: '/#home' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="brand-cluster">
        <Link to="/admin" className="admin-link" aria-label="Admin login">
          <img src="/wolf-logo.png" alt="Wolf logo" />
        </Link>
        <a href="/#home" className="brand-name">{personalInfo.name}</a>
      </div>

      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {navItems.map((item) =>
          <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        )}
        <a className="nav-cta" href={personalInfo.resumePath} download>
          Resume <FiArrowUpRight />
        </a>
      </nav>

      <button className="nav-toggle" type="button" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle menu">
        {open ? <FiX /> : <FiMenu />}
      </button>
    </header>
  );
}

export default Navbar;
