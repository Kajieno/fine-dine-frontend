import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';

export default function AdminHeader() {
  const { clearAuth, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate('/admin/login');
  };

  return (
    <header className="dashboard-header">
      <div className="dashboard-brand">
        <Link to="/admin/dashboard">Fine Dine Admin</Link>
      </div>
      <nav className="dashboard-nav">
        <Link to="/admin/dashboard">Overview</Link>
        <Link to="/admin/menus">Menus</Link>
      </nav>
      <div className="dashboard-user">
        <span>{user?.email || 'Admin'}</span>
        <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}
