import { useEffect, useState } from 'react';
import AdminHeader from '../components/layout/AdminHeader.jsx';
import Card from '../components/ui/Card.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { fetchAnalyticsOrders, fetchAnalyticsCancellations, fetchAnalyticsMenuPerformance } from '../api/client.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function AdminDashboardPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState(null);
  const [cancellations, setCancellations] = useState(null);
  const [menuPerf, setMenuPerf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const [o, c, m] = await Promise.all([
          fetchAnalyticsOrders(token),
          fetchAnalyticsCancellations(token),
          fetchAnalyticsMenuPerformance(token),
        ]);
        setOrders(o);
        setCancellations(c);
        setMenuPerf(m);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadAnalytics();
  }, [token]);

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

  if (error) {
    return (
      <main className="dashboard-shell">
        <AdminHeader />
        <section className="dashboard-content">
          <Card title="Error">
            <p>{error}</p>
          </Card>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-shell">
      <AdminHeader />
      <section className="dashboard-content">
        <div className="analytics-grid">
          <Card title="Total Orders">
            <h2 className="metric-value">{orders?.total_orders || 0}</h2>
          </Card>
          <Card title="Cancellations">
            <h2 className="metric-value">{cancellations?.total_cancellations || 0}</h2>
          </Card>
        </div>
        <Card title="Top Menu Items">
          {menuPerf?.items && menuPerf.items.length > 0 ? (
            <ul>
              {menuPerf.items.slice(0, 5).map((item, idx) => (
                <li key={idx}>Item {item.item_id}: {item._sum?.quantity || 0} orders</li>
              ))}
            </ul>
          ) : (
            <p>No menu data available</p>
          )}
        </Card>
      </section>
    </main>
  );
}
