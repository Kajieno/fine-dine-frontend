import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../contexts/CartContext.jsx';
import { fetchPublicMenu } from '../api/client.js';
import PublicHeader from '../components/layout/PublicHeader.jsx';
import MenuItemCard from '../components/menu/MenuItemCard.jsx';
import Button from '../components/ui/Button.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import CartDrawer from '../components/cart/CartDrawer.jsx';

export default function PublicMenuPage() {
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { addItem, items } = useCart();

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchPublicMenu()
      .then(setMenuData)
      .catch((err) => setError(err.message || 'Unable to load menu'))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const menu = menuData?.menus?.[0];
    return menu?.categories || [];
  }, [menuData]);

  const handleAdd = (item) => {
    if (!menuData) return;
    addItem({
      ...item,
      location_id: menuData.location.id,
      table_id: menuData.table.id,
    });
    setDrawerOpen(true);
  };

  if (loading) {
    return (
      <main className="page-shell">
        <PublicHeader />
        <section className="page-content"><LoadingSpinner /></section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-shell">
        <PublicHeader />
        <section className="page-content">
          <EmptyState title="Menu unavailable" description={error} />
        </section>
      </main>
    );
  }

  if (!menuData || !categories.length) {
    return (
      <main className="page-shell">
        <PublicHeader />
        <section className="page-content">
          <EmptyState title="No menu found" description="This restaurant has no active menu available right now." />
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <PublicHeader />
      <section className="hero-panel">
        <div>
          <p className="eyebrow">{menuData.brand.name}</p>
          <h1>{menuData.brand.name} Menu</h1>
          <p>{menuData.location.name} • Table {menuData.table.number}</p>
        </div>
        <div className="hero-actions">
          <Button onClick={() => setDrawerOpen(true)} type="button">View cart ({items.length})</Button>
        </div>
      </section>
      <section className="page-content">
        {categories.map((category) => (
          <div key={category.id} className="category-section">
            <div className="category-title">
              <h2>{category.name?.en || category.name || 'Category'}</h2>
            </div>
            <div className="menu-grid">
              {category.items.map((item) => (
                <MenuItemCard key={item.id} item={item} onAdd={handleAdd} />
              ))}
            </div>
          </div>
        ))}
      </section>
      {drawerOpen ? <CartDrawer onClose={() => setDrawerOpen(false)} /> : null}
    </main>
  );
}
