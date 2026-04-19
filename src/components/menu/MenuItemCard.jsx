import { useMemo, useState } from 'react';
import Button from '../ui/Button.jsx';

function formatOption(option) {
  if (!option) return '';
  if (typeof option === 'string') return option;
  if (typeof option === 'object') return option.label || option.name || option.value || JSON.stringify(option);
  return String(option);
}

export default function MenuItemCard({ item, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedChoice, setSelectedChoice] = useState(item.choices?.[0]?.options?.[0] ?? null);
  const [selectedSize, setSelectedSize] = useState(item.sizes?.[0] ?? null);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const unitPrice = useMemo(() => {
    if (selectedSize && selectedSize.price) {
      return Number(selectedSize.price);
    }
    return Number(item.price || 0);
  }, [item.price, selectedSize]);

  const totalPrice = unitPrice * quantity + selectedAddons.reduce((sum, addon) => sum + Number(addon.extra_price || 0), 0);

  const handleToggleAddon = (addon) => {
    setSelectedAddons((current) => {
      const exists = current.find((entry) => formatOption(entry.label) === formatOption(addon.label));
      if (exists) {
        return current.filter((entry) => formatOption(entry.label) !== formatOption(addon.label));
      }
      return [...current, addon];
    });
  };

  const handleAdd = () => {
    onAdd({
      item_id: item.id,
      name: item.name?.en || item.name || 'Menu item',
      description: item.description?.en || item.description || '',
      location_id: item.location_id || item.category?.menu?.location_id || null,
      table_id: item.category?.menu?.location_id ? null : null,
      unit_price: unitPrice + selectedAddons.reduce((sum, addon) => sum + Number(addon.extra_price || 0), 0),
      quantity,
      selected_choice: selectedChoice ? formatOption(selectedChoice) : null,
      selected_addons: selectedAddons.map((addon) => ({ label: formatOption(addon.label), price: Number(addon.extra_price || 0) })),
      selected_size: selectedSize ? { label: formatOption(selectedSize.label), price: Number(selectedSize.price) } : null,
      price_label: item.price,
      table_id: item.table_id || null,
      location_id: item.location_id || null,
      previewPrice: totalPrice,
    });
    setQuantity(1);
    setSelectedAddons([]);
  };

  return (
    <article className="menu-card">
      <div className="menu-card-header">
        <div>
          <h3>{item.name?.en || item.name}</h3>
          {item.description?.en || item.description ? <p>{item.description?.en || item.description}</p> : null}
        </div>
        <div className="menu-card-price">${unitPrice.toFixed(2)}</div>
      </div>

      {item.choices?.length ? (
        <div className="menu-card-option">
          <label>{item.choices[0].label?.en || item.choices[0].label || 'Choice'}</label>
          <select value={formatOption(selectedChoice)} onChange={(event) => setSelectedChoice(item.choices[0].options.find((option) => formatOption(option) === event.target.value) || null)}>
            {item.choices[0].options.map((option, index) => (
              <option key={index} value={formatOption(option)}>{formatOption(option)}</option>
            ))}
          </select>
        </div>
      ) : null}

      {item.sizes?.length ? (
        <div className="menu-card-option">
          <label>{item.sizes[0].label?.en || item.sizes[0].label || 'Size'}</label>
          <select value={selectedSize ? formatOption(selectedSize.label) : ''} onChange={(event) => setSelectedSize(item.sizes.find((size) => formatOption(size.label) === event.target.value) || null)}>
            {item.sizes.map((size) => (
              <option key={size.id} value={formatOption(size.label)}>{formatOption(size.label)} (+${Number(size.price || 0).toFixed(2)})</option>
            ))}
          </select>
        </div>
      ) : null}

      {item.addons?.length ? (
        <div className="menu-card-addons">
          <strong>Add-ons</strong>
          {item.addons.map((addon) => (
            <label key={addon.id} className="addon-option">
              <input type="checkbox" checked={selectedAddons.some((entry) => formatOption(entry.label) === formatOption(addon.label))} onChange={() => handleToggleAddon(addon)} />
              {addon.label?.en || addon.label || 'Addon'} (+${Number(addon.extra_price || 0).toFixed(2)})
            </label>
          ))}
        </div>
      ) : null}

      <div className="menu-card-actions">
        <div className="quantity-control">
          <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <span>{quantity}</span>
          <button type="button" onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
        <Button onClick={handleAdd} type="button">Add to cart</Button>
      </div>
    </article>
  );
}
