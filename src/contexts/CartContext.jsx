import { createContext, useContext, useEffect, useState } from 'react';
const STORAGE_CART_KEY = 'fineDineCart';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem(STORAGE_CART_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((current) => {
      const existingIndex = current.findIndex((entry) => entry.item_id === item.item_id && JSON.stringify(entry.selected_choice) === JSON.stringify(item.selected_choice) && JSON.stringify(entry.selected_addons) === JSON.stringify(item.selected_addons) && JSON.stringify(entry.selected_size) === JSON.stringify(item.selected_size));
      if (existingIndex >= 0) {
        const next = [...current];
        next[existingIndex].quantity += item.quantity;
        return next;
      }
      return [...current, item];
    });
  };

  const updateItemQuantity = (itemId, selectedChoice, selectedAddons, selectedSize, quantity) => {
    setItems((current) =>
      current
        .map((item) => {
          const sameChoice = JSON.stringify(item.selected_choice) === JSON.stringify(selectedChoice);
          const sameAddons = JSON.stringify(item.selected_addons) === JSON.stringify(selectedAddons);
          const sameSize = JSON.stringify(item.selected_size) === JSON.stringify(selectedSize);
          if (item.item_id === itemId && sameChoice && sameAddons && sameSize) {
            return { ...item, quantity: Math.max(1, quantity) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (itemId, selectedChoice, selectedAddons, selectedSize) => {
    setItems((current) =>
      current.filter((item) => {
        const sameChoice = JSON.stringify(item.selected_choice) === JSON.stringify(selectedChoice);
        const sameAddons = JSON.stringify(item.selected_addons) === JSON.stringify(selectedAddons);
        const sameSize = JSON.stringify(item.selected_size) === JSON.stringify(selectedSize);
        return !(item.item_id === itemId && sameChoice && sameAddons && sameSize);
      })
    );
  };

  const clearCart = () => setItems([]);

  const locationId = items[0]?.location_id || null;
  const tableId = items[0]?.table_id || null;
  const total = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, updateItemQuantity, removeItem, clearCart, locationId, tableId, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
