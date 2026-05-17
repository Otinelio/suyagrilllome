import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, Info, MapPin } from 'lucide-react';
import '../styles/layout.css';
import { cn } from '../lib/utils';

export default function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="bottom-nav mobile-only">
      <Link to="/" className={cn('bottom-nav-item', path === '/' && 'active')}>
        <Home size={22} strokeWidth={1.5} />
        <span className="bottom-nav-label">Home</span>
      </Link>
      <Link to="/menu" className={cn('bottom-nav-item', path === '/menu' && 'active')}>
        <UtensilsCrossed size={22} strokeWidth={1.5} />
        <span className="bottom-nav-label">Menu</span>
      </Link>
      <Link to="/about" className={cn('bottom-nav-item', path === '/about' && 'active')}>
        <Info size={22} strokeWidth={1.5} />
        <span className="bottom-nav-label">À propos</span>
      </Link>
      <Link to="/contact" className={cn('bottom-nav-item', path === '/contact' && 'active')}>
        <MapPin size={22} strokeWidth={1.5} />
        <span className="bottom-nav-label">Contact</span>
      </Link>
    </nav>
  );
}
