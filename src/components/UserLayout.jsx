import { Outlet, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function UserLayout() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className="navbar" style={{
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.9)',
        boxShadow: scrolled ? '0 4px 20px rgba(0, 0, 0, 0.05)' : 'none',
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s ease'
      }}>
        <div className="nav-container" style={{
          maxWidth: '1200px', margin: '0 auto', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-blue)', gap: '0.5rem' }}>
            <span className="material-symbols-rounded logo-icon">public</span>
            InAmigos Foundation
          </Link>
          <ul className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
            <li><a href="#home" style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Home</a></li>
            <li><a href="#features" style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Features</a></li>
            <li><a href="#campaigns" style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Campaigns</a></li>
            <li><a href="#impact" style={{ fontWeight: 500, color: 'var(--text-dark)' }}>Impact</a></li>
            <li><Link to="/admin" style={{ fontWeight: 500, color: 'var(--primary-green)' }}>Admin Panel</Link></li>
          </ul>
          <a href="#donate" className="btn btn-primary nav-donate">Donate Now</a>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>

      <footer id="contact" className="footer" style={{ backgroundColor: 'var(--text-dark)', color: 'white', padding: '5rem 2rem 1.5rem' }}>
        <div className="footer-container" style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div className="footer-col about-col">
            <div className="logo" style={{ color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', fontSize: '1.5rem', fontWeight: 800, gap: '0.5rem' }}>
              <span className="material-symbols-rounded">public</span> InAmigos
            </div>
            <p style={{ color: '#9CA3AF', marginBottom: '1.5rem' }}>Empowering communities through technology, education & social impact. Join us to make the world a better place.</p>
          </div>
          <div className="footer-col links-col">
            <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Quick Links</h4>
            <ul>
              <li style={{ marginBottom: '0.75rem' }}><a href="#home" style={{ color: '#9CA3AF' }}>Home</a></li>
              <li style={{ marginBottom: '0.75rem' }}><a href="#donate" style={{ color: '#9CA3AF' }}>Donate</a></li>
              <li style={{ marginBottom: '0.75rem' }}><a href="#volunteer" style={{ color: '#9CA3AF' }}>Volunteer</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom" style={{ textAlign: 'center', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', color: '#9CA3AF', fontSize: '0.9rem' }}>
          <p>&copy; 2026 InAmigos Foundation. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
