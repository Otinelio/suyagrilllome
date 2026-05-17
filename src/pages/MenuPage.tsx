import { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Hash, Clock, Flame, BellRing, CheckCircle, MessageCircle, X } from 'lucide-react';
import { getRestaurantData, getOrders, saveOrders } from '../data/store';
import { cn } from '../lib/utils';
import '../styles/menu.css';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export default function MenuPage({ scanMode = false }: { scanMode?: boolean }) {
  const data = getRestaurantData();
  const [activeCategory, setActiveCategory] = useState(data.categories[0]?.id);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [tableModalOpen, setTableModalOpen] = useState(scanMode && !localStorage.getItem('tableNumber'));
  const [tableNumber, setTableNumber] = useState('');
  
  // Tracking
  const [orderStatus, setOrderStatus] = useState<string | null>(null);
  const orderId = localStorage.getItem('legrm_last_order_id');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!orderId) return;
    const poll = () => {
      const order = getOrders().find((o: any) => o.id === orderId);
      if (order) setOrderStatus(order.status);
    };
    poll();
    const interval = setInterval(poll, 3000);
    window.addEventListener('storage', poll);
    return () => { clearInterval(interval); window.removeEventListener('storage', poll); };
  }, [orderId]);

  const handleTableSubmit = () => {
    if (tableNumber.trim()) {
      localStorage.setItem('tableNumber', tableNumber.trim());
      setTableModalOpen(false);
    }
  };

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const el = document.getElementById(`cat-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateCart = (item: any, delta: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        if (existing.qty + delta <= 0) return prev.filter(i => i.id !== item.id);
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + delta } : i);
      }
      if (delta > 0) return [...prev, { id: item.id, name: item.name, price: item.price, qty: delta }];
      return prev;
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const [note, setNote] = useState('');
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (scanMode) {
      const order = {
        id: "order_" + Date.now(),
        tableNumber: localStorage.getItem("tableNumber") || "?",
        items: cart.map(i => ({ name: i.name, qty: i.qty, unitPrice: i.price, price: i.price * i.qty })),
        note,
        total,
        status: "pending",
        timestamp: Date.now(),
        statusUpdatedAt: Date.now()
      };
      const orders = getOrders();
      orders.push(order);
      saveOrders(orders);
      localStorage.setItem("legrm_last_order_id", order.id);
      setCart([]);
      setIsDrawerOpen(false);
      window.location.reload(); // refresh to show tracking block
    } else {
      const itemsText = cart.map(i => `${i.qty}× ${i.name} — ${i.qty * i.price} FCFA`).join('\n');
      const message = `Commande Suya Grill Lomé :\n${itemsText}\n\nTotal : ${total} FCFA${note ? `\n\nNote: ${note}` : ''}`;
      window.open(`https://wa.me/${data.restaurant.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  return (
    <div className="menu-page">
      {/* Table Modal for Scan Mode */}
      {tableModalOpen && (
        <div className="table-modal-overlay">
          <div className="table-modal">
            <Hash size={40} className="table-modal-icon" strokeWidth={1.5} />
            <h2 className="table-modal-title">VOTRE TABLE ?</h2>
            <p className="table-modal-desc">Entrez le numéro de votre table</p>
            <input 
              type="text" 
              className="table-modal-input"
              placeholder="ex : 12"
              value={tableNumber}
              onChange={e => setTableNumber(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleTableSubmit()}
            />
            <button className="table-modal-btn" onClick={handleTableSubmit}>CONFIRMER</button>
          </div>
        </div>
      )}

      {/* Tracking Block */}
      {orderStatus && (
        <div className={cn("order-tracking-block", `order-status-${orderStatus}`)}>
          {orderStatus === 'pending' && <Clock size={24} className="order-tracking-icon" />}
          {orderStatus === 'preparing' && <Flame size={24} className="order-tracking-icon" />}
          {orderStatus === 'ready' && <BellRing size={24} className="order-tracking-icon" />}
          {orderStatus === 'served' && <CheckCircle size={24} className="order-tracking-icon" />}
          
          <span className="order-tracking-text">
            {orderStatus === 'pending' && "En attente de la cuisine..."}
            {orderStatus === 'preparing' && "En préparation — ça grille !"}
            {orderStatus === 'ready' && "Votre commande est prête !"}
            {orderStatus === 'served' && "Servie · Bon appétit !"}
          </span>

          {orderStatus === 'served' && (
            <button 
              className="btn-new-order"
              onClick={() => {
                localStorage.removeItem("legrm_last_order_id");
                setOrderStatus(null);
              }}
            >
              Nouvelle commande
            </button>
          )}
        </div>
      )}

      {/* Category Nav */}
      <div className="category-nav-wrapper">
        <div className="category-nav-scroll">
          {data.categories.map((cat: any) => (
            <div 
              key={cat.id} 
              className={cn("category-pill", activeCategory === cat.id && "active")}
              onClick={() => scrollToCategory(cat.id)}
            >
              {cat.name}
            </div>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      {data.categories.map((cat: any) => {
        const items = data.items.filter((i: any) => i.categoryId === cat.id);
        if (items.length === 0) return null;

        return (
          <section key={cat.id} id={`cat-${cat.id}`} className="menu-category-section">
            <h2 className="menu-category-title">{cat.name}</h2>
            <div className="menu-grid">
              {items.map((item: any) => {
                const inCart = cart.find(c => c.id === item.id);
                return (
                  <div key={item.id} className="menu-item-card">
                    <div className="menu-item-image-wrapper">
                      {item.imageUrl && <img src={item.imageUrl} alt={item.name} className="menu-item-image" />}
                      {!item.available && (
                        <div className="menu-item-unavailable-overlay">
                          <span className="menu-item-unavailable-text">Indisponible</span>
                        </div>
                      )}
                    </div>
                    <div className="menu-item-content">
                      <h3 className="menu-item-name">{item.name}</h3>
                      <p className="menu-item-desc">{item.description}</p>
                      <div className="menu-item-footer">
                        <span className="menu-item-price">{item.price} FCFA</span>
                        {item.available && (
                          inCart ? (
                            <div className="qty-control">
                              <button className="qty-btn" onClick={() => updateCart(item, -1)}>
                                <Minus size={18} strokeWidth={2} />
                              </button>
                              <span className="qty-count">{inCart.qty}</span>
                              <button className="qty-btn" onClick={() => updateCart(item, 1)}>
                                <Plus size={18} strokeWidth={2} />
                              </button>
                            </div>
                          ) : (
                            <button className="btn-add-circle" onClick={() => updateCart(item, 1)}>
                              <Plus size={16} strokeWidth={2} />
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Cart Fab */}
      {cart.length > 0 && (
        <div className="cart-fab" onClick={() => setIsDrawerOpen(true)}>
          <ShoppingCart size={24} />
          <div className="cart-fab-badge">{cart.reduce((s, i) => s + i.qty, 0)}</div>
        </div>
      )}

      {/* Cart Drawer Overlay */}
      <div 
        className={cn("drawer-overlay", isDrawerOpen && "open")}
        onClick={() => setIsDrawerOpen(false)}
      ></div>

      {/* Cart Drawer */}
      <div className={cn("cart-drawer", isDrawerOpen && "open")}>
        <div className="drawer-header">
          <h2 className="drawer-title">VOTRE PANIER</h2>
          <button className="drawer-close" onClick={() => setIsDrawerOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="drawer-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingCart size={48} />
              <span className="empty-cart-text">Votre panier est vide</span>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateCart(item, -1)}>
                      <Minus size={14} />
                    </button>
                    <span className="qty-count">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateCart(item, 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">{item.price * item.qty} FCFA</div>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              <textarea 
                className="cart-note" 
                placeholder="Note pour la cuisine (facultatif)"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span className="drawer-total-label">Total</span>
              <span className="drawer-total-value">{total} FCFA</span>
            </div>
            <button className="btn-checkout" onClick={handleCheckout}>
              <MessageCircle size={20} />
              {scanMode ? "ENVOYER MA COMMANDE" : "COMMANDER SUR WHATSAPP"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
