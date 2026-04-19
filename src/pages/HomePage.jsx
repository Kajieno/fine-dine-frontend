import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="page-content" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#1f2937' }}>
          Welcome to Fine Dine
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#6b7280', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
          Experience restaurant dining like never before. Scan QR codes at your table to browse menus,
          place orders, and enjoy seamless service.
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/admin/login">
            <Button>Restaurant Admin</Button>
          </Link>
          <Link to="/captain/login">
            <Button variant="secondary">Staff Login</Button>
          </Link>
        </div>
        <p style={{ marginTop: '40px', fontSize: '0.9rem', color: '#9ca3af' }}>
          For customers: Scan the QR code at your table to access the menu
        </p>
      </section>
    </main>
  );
}