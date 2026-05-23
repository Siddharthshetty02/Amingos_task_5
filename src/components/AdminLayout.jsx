import { Outlet, Link } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-light)' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: 'white', borderRight: '1px solid rgba(0,0,0,0.05)', padding: '2rem 1rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-blue)', gap: '0.5rem', marginBottom: '3rem', paddingLeft: '1rem' }}>
          <span className="material-symbols-rounded">public</span>
          InAmigos Admin
        </Link>
        
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>
            <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '8px', color: 'var(--primary-blue)', backgroundColor: 'rgba(10, 110, 189, 0.1)', fontWeight: 600 }}>
              <span className="material-symbols-rounded">dashboard</span> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '8px', color: 'var(--text-muted)', fontWeight: 500 }}>
              <span className="material-symbols-rounded">web</span> Back to Website
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}
