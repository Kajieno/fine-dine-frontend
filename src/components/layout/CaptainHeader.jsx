import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';

export default function CaptainHeader() {
  const { clearAuth, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate('/captain/login');
  };

  return (
    <header className="dashboard-header">
      <div className="dashboard-brand">
        <Link to="/captain/orders">Fine Dine Staff</Link>
      </div>
      <nav className="dashboard-nav">
        <Link to="/captain/orders">Orders</Link>
      </nav>
      <div className="dashboard-user">
        <span>{user?.email || 'Captain'}</span>
        <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}
