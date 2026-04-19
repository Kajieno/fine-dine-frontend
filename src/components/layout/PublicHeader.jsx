import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext.jsx';

export default function PublicHeader() {
  const { items, total } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="site-header">
      <div className="brand-title">
        <Link to="/">Fine Dine QR Menu</Link>
      </div>
      <nav className="site-nav">
        <Link to="/cart">Cart ({itemCount})</Link>
        <Link to="/admin/login">Admin</Link>
        <Link to="/captain/login">Captain</Link>
      </nav>
      <div className="site-summary">
        <span>${total.toFixed(2)}</span>
      </div>
    </header>
  );
}
