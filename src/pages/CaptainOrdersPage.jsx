import { useEffect, useState } from 'react';
import CaptainHeader from '../components/layout/CaptainHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { fetchCaptainOrders, acceptCaptainOrder } from '../api/client.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function CaptainOrdersPage() {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('PENDING');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    loadOrders();
  }, [token, user, filter]);

  const loadOrders = async () => {
    if (!user?.locationId) {
      setError('No location assigned to your account');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const response = await fetchCaptainOrders(user.locationId, filter, token);
      setOrders(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptOrder = async (orderId) => {
    setUpdating(orderId);
    try {
      const estimatedMinutes = prompt('Estimated minutes to prepare?', '15');
      if (estimatedMinutes) {
        await acceptCaptainOrder(orderId, parseInt(estimatedMinutes), token);
        setOrders((current) => current.map((o) => (o.id === orderId ? { ...o, status: 'ACCEPTED' } : o)));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <main className="dashboard-shell">
        <CaptainHeader />
        <section className="dashboard-content">
          <LoadingSpinner />
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-shell">
      <CaptainHeader />
      <section className="dashboard-content">
        <Card title="Orders">
          <div className="filter-buttons">
            {['PENDING', 'ACCEPTED', 'CANCELED_BY_GUEST'].map((status) => (
              <Button key={status} variant={filter === status ? 'primary' : 'secondary'} onClick={() => setFilter(status)}>
                {status}
              </Button>
            ))}
          </div>
          {error ? <p style={{ color: 'red' }}>{error}</p> : null}
          {orders.length === 0 ? (
            <EmptyState title="No orders" description={`No ${filter.toLowerCase()} orders at this time.`} />
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <Card key={order.id} className="order-card">
                  <div className="order-header">
                    <h3>Order #{order.id}</h3>
                    <span className={`status status-${order.status}`}>{order.status}</span>
                  </div>
                  <p>Table: {order.table?.number}</p>
                  <p>Items: {order.orderItems?.length || 0}</p>
                  {order.status === 'PENDING' ? (
                    <Button onClick={() => handleAcceptOrder(order.id)} disabled={updating === order.id}>
                      {updating === order.id ? 'Accepting...' : 'Accept order'}
                    </Button>
                  ) : null}
                </Card>
              ))}
            </div>
          )}
        </Card>
      </section>
    </main>
  );
}
