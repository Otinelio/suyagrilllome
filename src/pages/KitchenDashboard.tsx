import { useState, useEffect } from 'react';
import { LogOut, Archive, AlertCircle, Clock, Flame, BellRing, CheckCircle, Bell } from 'lucide-react';
import { CUISINE_PASSWORD, getOrders, updateOrderStatus, saveOrders } from '../data/store';
import { cn } from '../lib/utils';
import '../styles/kitchen.css';

function playOrderBeep() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.4);
  } catch {
    // Ignore error if audio not allowed
  }
}

export default function KitchenDashboard() {
  const [auth, setAuth] = useState(localStorage.getItem('cuisineAuth') === 'true');
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [time, setTime] = useState('');
  const [activeTab, setActiveTab] = useState('pending');
  const [toasts, setToasts] = useState<any[]>([]);

  const handleLogin = () => {
    if (pwd === CUISINE_PASSWORD) {
      localStorage.setItem('cuisineAuth', 'true');
      setAuth(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 400);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cuisineAuth');
    setAuth(false);
  };

  useEffect(() => {
    if (!auth) return;

    // Clock
    const timeInterval = setInterval(() => {
      const now = new Date();
      setTime(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`);
    }, 1000);

    // Initial load
    let currentOrders = getOrders();
    setOrders(currentOrders);
    let knownIds = currentOrders.map((o: any) => o.id);

    // Order polling
    const pollOrders = () => {
      const updated = getOrders();
      setOrders(updated);
      
      const newOnes = updated.filter((o: any) => !knownIds.includes(o.id));
      if (newOnes.length > 0) {
        playOrderBeep();
        setTimeout(playOrderBeep, 250);
        
        newOnes.forEach((o: any) => {
          const id = Date.now() + Math.random();
          setToasts(prev => [...prev.slice(-2), { id, text: `Nouvelle commande · Table ${o.tableNumber} · ${o.items.length} article(s)` }]);
          setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
        });
        
        knownIds = updated.map((o: any) => o.id);
      }
    };

    const pollInterval = setInterval(pollOrders, 3000);
    window.addEventListener('storage', pollOrders);

    return () => {
      clearInterval(timeInterval);
      clearInterval(pollInterval);
      window.removeEventListener('storage', pollOrders);
    };
  }, [auth]);

  const archiveServed = () => {
    const cutoff = Date.now() - 2 * 60 * 60 * 1000;
    const newOrders = getOrders().filter(
      (o: any) => !(o.status === "served" && o.statusUpdatedAt < cutoff)
    );
    saveOrders(newOrders);
    setOrders(newOrders);
  };

  if (!auth) {
    return (
      <div className="kitchen-login">
        <div className="kitchen-login-card">
          <h1 className="kitchen-login-title">SUYA GRILL — CUISINE</h1>
          <input 
            type="password" 
            className="kitchen-input" 
            placeholder="Mot de passe"
            value={pwd}
            onChange={e => setPwd(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
          {error && <div style={{color: 'var(--accent-red)', fontSize: '14px'}}>Mot de passe incorrect</div>}
          <button className="kitchen-btn" onClick={handleLogin}>ACCÉDER</button>
        </div>
      </div>
    );
  }

  const activeCount = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;

  const getColData = (status: string) => {
    let filtered = orders.filter(o => o.status === status);
    if (status === 'served') filtered = filtered.slice(-10); // max 10
    return filtered;
  };

  const nextStatus: Record<string, string> = {
    'pending': 'preparing',
    'preparing': 'ready',
    'ready': 'served'
  };

  const handleAction = (orderId: string, currentStatus: string) => {
    const next = nextStatus[currentStatus];
    if (next) {
      updateOrderStatus(orderId, next);
      setOrders(getOrders());
    }
  };

  return (
    <div className="kitchen-page">
      <div className="kitchen-topbar">
        <div className="kitchen-brand">CUISINE</div>
        <div className="kitchen-clock">{time}</div>
        <div className="kitchen-topbar-actions">
          {activeCount > 0 && <span className="kitchen-badge">{activeCount}</span>}
          <button className="kitchen-action-btn" onClick={archiveServed} title="Archiver les servis">
            <Archive size={20} />
          </button>
          <button className="kitchen-action-btn" onClick={handleLogout}>
            <LogOut size={20} />
          </button>
        </div>
      </div>

      <div className="kitchen-mobile-tabs mobile-only">
        <button className={cn("mobile-tab", activeTab === 'pending' && "active")} onClick={() => setActiveTab('pending')}>En attente</button>
        <button className={cn("mobile-tab", activeTab === 'preparing' && "active")} onClick={() => setActiveTab('preparing')}>En préparation</button>
        <button className={cn("mobile-tab", activeTab === 'ready' && "active")} onClick={() => setActiveTab('ready')}>Prêt</button>
        <button className={cn("mobile-tab", activeTab === 'served' && "active")} onClick={() => setActiveTab('served')}>Servi</button>
      </div>

      <div className="kitchen-kanban">
        <KanbanColumn 
          title="EN ATTENTE" 
          icon={<Clock size={18} color="#C9A84C" />} 
          color="#C9A84C" 
          items={getColData('pending')} 
          visible={window.innerWidth >= 768 || activeTab === 'pending'}
          onAction={(id: string) => handleAction(id, 'pending')}
        />
        <KanbanColumn 
          title="EN PRÉPARATION" 
          icon={<Flame size={18} color="#E36B1F" />} 
          color="#E36B1F" 
          items={getColData('preparing')} 
          visible={window.innerWidth >= 768 || activeTab === 'preparing'}
          onAction={(id: string) => handleAction(id, 'preparing')}
        />
        <KanbanColumn 
          title="PRÊT" 
          icon={<BellRing size={18} color="#25D366" />} 
          color="#25D366" 
          items={getColData('ready')} 
          visible={window.innerWidth >= 768 || activeTab === 'ready'}
          onAction={(id: string) => handleAction(id, 'ready')}
        />
        <KanbanColumn 
          title="SERVI" 
          icon={<CheckCircle size={18} color="#444444" />} 
          color="#444444" 
          items={getColData('served')} 
          visible={window.innerWidth >= 768 || activeTab === 'served'}
          onAction={(id: string) => handleAction(id, 'ready')} // actually next is served, handled
        />
      </div>

      {toasts.map((t, idx) => (
        <div key={t.id} className="kitchen-toast" style={{ top: `${72 + idx * 60}px` }}>
          <Bell size={16} color="var(--accent-orange)" />
          <span className="toast-text">{t.text}</span>
        </div>
      ))}
    </div>
  );
}

function KanbanColumn({ title, icon, color, items, visible, onAction }: any) {
  if (!visible) return null;

  return (
    <div className="kanban-column">
      <div className="kanban-col-header" style={{ borderBottom: `2px solid ${color}` }}>
        {icon}
        <h3 className="kanban-col-title" style={{ color }}>{title}</h3>
        <span className="kanban-col-count">{items.length}</span>
      </div>

      <div className="kanban-cards">
        {items.map((o: any) => (
          <OrderCard key={o.id} order={o} onAction={() => onAction(o.id)} />
        ))}
      </div>
    </div>
  );
}

function OrderCard({ order, onAction }: any) {
  const ageMins = Math.floor((Date.now() - order.timestamp) / 60000);
  
  let timeClass = '';
  let timeIcon = null;
  if (order.status !== 'served') {
    if (ageMins >= 20) {
      timeClass = 'time-danger';
      timeIcon = <AlertCircle size={14} />;
    } else if (ageMins >= 10) {
      timeClass = 'time-warning';
      timeIcon = <AlertCircle size={14} />;
    }
  }

  let btnLabel = '';
  if (order.status === 'pending') btnLabel = 'Prendre en charge';
  if (order.status === 'preparing') btnLabel = 'Commande prête';
  if (order.status === 'ready') btnLabel = 'Marquer servie';

  return (
    <div className={`order-card status-${order.status}`}>
      <div className="order-header">
        <h4 className="order-table">Table {order.tableNumber}</h4>
        <div className={`order-time ${timeClass}`}>
          {timeIcon}
          il y a {ageMins} min
        </div>
      </div>

      <div className="order-items">
        {order.items.map((item: any, i: number) => (
          <div key={i} className="order-item">{item.qty}× {item.name}</div>
        ))}
      </div>

      {order.note && (
        <div className="order-note">
          <AlertCircle size={14} color="var(--accent-orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{order.note}</span>
        </div>
      )}

      {btnLabel && (
        <button 
          className={`order-action-btn btn-status-${order.status}`}
          onClick={onAction}
        >
          {btnLabel}
        </button>
      )}
    </div>
  );
}
