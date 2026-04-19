import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { useCart } from '../../contexts/CartContext.jsx';

export default function CartDrawer({ onClose }) {
  const { items, total } = useCart();

  return (
    <aside className="cart-drawer">
      <div className="drawer-header">
        <h2>Your cart</h2>
        <button className="drawer-close" onClick={onClose}>&times;</button>
      </div>
      {items.length === 0 ? (
        <p className="drawer-empty">Your cart is empty.</p>
      ) : (
        <div className="drawer-body">
          {items.map((item, index) => (
            <div key={`${item.item_id}-${index}`} className="drawer-item">
              <div>
                <strong>{item.name}</strong>
                <div className="drawer-item-meta">
                  {item.selected_choice ? <span>Choice: {item.selected_choice}</span> : null}
                  {item.selected_size ? <span>Size: {item.selected_size.label}</span> : null}
                </div>
              </div>
              <div>
                <span>{item.quantity} × ${item.unit_price.toFixed(2)}</span>
              </div>
            </div>
          ))}
          <div className="drawer-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <Link to="/cart" className="drawer-button" onClick={onClose}>
            <Button type="button">Go to checkout</Button>
          </Link>
        </div>
      )}
    </aside>
  );
}
