import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext.jsx';
import { createOrder } from '../api/client.js';
import PublicHeader from '../components/layout/PublicHeader.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

export default function CartPage() {
  const { items, total, locationId, tableId, clearCart, updateItemQuantity, removeItem } = useCart();
  const [guestInfo, setGuestInfo] = useState({ name: '', email: '', phone: '' });
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!locationId || !tableId) {
      setError('Cart does not contain a valid table selection.');
      return;
    }
    setLoading(true);
    setError(null);
    const body = {
      location_id: locationId,
      table_id: tableId,
      items: items.map((item) => ({
        item_id: item.item_id,
        quantity: item.quantity,
        unit_price: item.unit_price,
        selected_choice: item.selected_choice,
        selected_addons: item.selected_addons,
        selected_size: item.selected_size,
      })),
      notes: notes ? [notes] : [],
      guest_info: Object.values(guestInfo).some(v => v) ? guestInfo : undefined,
    };

    try {
      const order = await createOrder(body);
      setOrderSuccess(order.id);
      clearCart();
    } catch (err) {
      setError(err.message || 'Unable to create order.');
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <main className="page-shell">
        <PublicHeader />
        <section className="page-content">
          <Card title="Order confirmed!">
            <div className="order-success">
              <p>Your order has been submitted successfully.</p>
              <p className="order-id">Order ID: <strong>#{orderSuccess}</strong></p>
              <p className="order-message">Staff will prepare your order and notify you when it's ready.</p>
              <Button onClick={() => navigate('/')} type="button">Continue browsing menu</Button>
            </div>
          </Card>
        </section>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="page-shell">
        <PublicHeader />
        <section className="page-content">
          <EmptyState title="Your cart is empty" description="Add menu items to your cart before checking out." action={<Button onClick={() => navigate('/')} type="button">Browse menu</Button>} />
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <PublicHeader />
      <section className="checkout-shell">
        <div className="checkout-summary card">
          <h2>Your order</h2>
          <div className="order-items">
            {items.map((item, index) => (
              <div key={`${item.item_id}-${index}`} className="order-item-row">
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.selected_choice ? `Choice: ${item.selected_choice}` : ''} {item.selected_size ? `• Size: ${item.selected_size.label}` : ''}</p>
                </div>
                <div className="order-item-controls">
                  <button type="button" onClick={() => updateItemQuantity(item.item_id, item.selected_choice, item.selected_addons, item.selected_size, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateItemQuantity(item.item_id, item.selected_choice, item.selected_addons, item.selected_size, item.quantity + 1)}>+</button>
                  <button type="button" className="text-button" onClick={() => removeItem(item.item_id, item.selected_choice, item.selected_addons, item.selected_size)}>Remove</button>
                </div>
                <span>${(item.unit_price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-total">
            <span>Order total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </div>
        <form className="checkout-form card" onSubmit={handleSubmit}>
          <h2>Guest details</h2>
          <label>
            Name
            <input type="text" value={guestInfo.name} onChange={(event) => setGuestInfo((prev) => ({ ...prev, name: event.target.value }))} placeholder="Optional" />
          </label>
          <label>
            Email
            <input type="email" value={guestInfo.email} onChange={(event) => setGuestInfo((prev) => ({ ...prev, email: event.target.value }))} placeholder="Optional" />
          </label>
          <label>
            Phone
            <input type="tel" value={guestInfo.phone} onChange={(event) => setGuestInfo((prev) => ({ ...prev, phone: event.target.value }))} placeholder="Optional" />
          </label>
          <label>
            Special requests
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows="4" placeholder="Add any special instructions or notes" />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <Button type="submit" disabled={loading}>{loading ? 'Placing order...' : 'Place order'}</Button>
        </form>
      </section>
    </main>
  );
}
