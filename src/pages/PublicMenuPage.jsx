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
      .then((data) => {
        // Validate the response structure
        if (!data || typeof data !== 'object') {
          throw new Error('Invalid menu data received');
        }
        setMenuData(data);
      })
      .catch((err) => {
        console.error('Menu fetch error:', err);
        setError(err.message || 'Unable to load menu');
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    try {
      const menu = menuData?.menus?.[0];
      if (!menu || !Array.isArray(menu.categories)) {
        return [];
      }
      return menu.categories.filter(cat => cat && typeof cat === 'object');
    } catch (err) {
      console.error('Error processing categories:', err);
      return [];
    }
  }, [menuData]);

  const handleAdd = (item) => {
    if (!menuData || !item) return;

    try {
      addItem({
        ...item,
        location_id: menuData.location?.id || null,
        table_id: menuData.table?.id || null,
      });
      setDrawerOpen(true);
    } catch (err) {
      console.error('Error adding item to cart:', err);
    }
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
          <EmptyState
            title="Menu unavailable"
            description={error}
            action={
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
            }
          />
        </section>
      </main>
    );
  }

  if (!menuData || !categories.length) {
    return (
      <main className="page-shell">
        <PublicHeader />
        <section className="page-content">
          <EmptyState
            title="No menu found"
            description="This restaurant has no active menu available right now."
          />
        </section>
      </main>
    );
  }

  // Safe access with fallbacks
  const brandName = menuData.brand?.name || 'Restaurant';
  const locationName = menuData.location?.name || 'Location';
  const tableNumber = menuData.table?.number || 'Table';

  return (
    <main className="page-shell">
      <PublicHeader />
      <section className="hero-panel">
        <div>
          <p className="eyebrow">{brandName}</p>
          <h1>{brandName} Menu</h1>
          <p>{locationName} • Table {tableNumber}</p>
        </div>
        <div className="hero-actions">
          <Button onClick={() => setDrawerOpen(true)} type="button">
            View cart ({items.length})
          </Button>
        </div>
      </section>
      <section className="page-content">
        {categories.map((category) => {
          if (!category || !category.id) return null;

          const categoryName = category.name?.en || category.name || 'Category';
          const categoryItems = Array.isArray(category.items) ? category.items.filter(item => item && item.id) : [];

          return (
            <div key={category.id} className="category-section">
              <div className="category-title">
                <h2>{categoryName}</h2>
              </div>
              <div className="menu-grid">
                {categoryItems.length > 0 ? (
                  categoryItems.map((item) => (
                    <MenuItemCard key={item.id} item={item} onAdd={handleAdd} />
                  ))
                ) : (
                  <EmptyState
                    title="No items available"
                    description={`No items are currently available in ${categoryName}`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </section>
      {drawerOpen ? <CartDrawer onClose={() => setDrawerOpen(false)} /> : null}
    </main>
  );
}
