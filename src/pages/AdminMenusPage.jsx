import { useEffect, useState } from 'react';
import AdminHeader from '../components/layout/AdminHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { fetchAdminMenus, createAdminMenu, deleteAdminMenu } from '../api/client.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function AdminMenusPage() {
  const { token } = useAuth();
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [menuName, setMenuName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadMenus();
  }, [token]);

  const loadMenus = async () => {
    try {
      setLoading(true);
      const response = await fetchAdminMenus(token);
      setMenus(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!menuName.trim()) return;
    setCreating(true);
    try {
      const created = await createAdminMenu({ name: menuName, active: true }, token);
      setMenus((current) => [...current, created]);
      setMenuName('');
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this menu?')) return;
    try {
      await deleteAdminMenu(id, token);
      setMenus((current) => current.filter((m) => m.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <main className="dashboard-shell">
        <AdminHeader />
        <section className="dashboard-content">
          <LoadingSpinner />
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-shell">
      <AdminHeader />
      <section className="dashboard-content">
        <Card title="Create Menu">
          <div className="form-group">
            <input type="text" value={menuName} onChange={(e) => setMenuName(e.target.value)} placeholder="Menu name" />
            <Button onClick={handleCreate} disabled={creating}>
              {creating ? 'Creating...' : 'Create'}
            </Button>
          </div>
          {error ? <p style={{ color: 'red' }}>{error}</p> : null}
        </Card>
        {menus.length === 0 ? (
          <EmptyState title="No menus" description="Create your first menu to get started." />
        ) : (
          <Card title="Your Menus">
            <div className="menus-list">
              {menus.map((menu) => (
                <div key={menu.id} className="menu-row">
                  <div>
                    <h3>{menu.name}</h3>
                    <p>{menu.active ? 'Active' : 'Inactive'}</p>
                  </div>
                  <div>
                    <Button variant="secondary" onClick={() => handleDelete(menu.id)}>Delete</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </section>
    </main>
  );
}
