import { Link } from 'react-router-dom';
import '../styles/layout.css';

export default function Navbar() {
  return (
    <nav className="navbar-desktop desktop-only">
      <Link to="/" className="nav-logo-group">
        <span className="nav-logo-suya">SUYA GRILL</span>
        <span className="nav-logo-lome">LOMÉ</span>
      </Link>
      
      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">À propos</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/menu" className="nav-link">Menu</Link>
        <Link to="/menu">
          <button className="nav-cta">Commander</button>
        </Link>
      </div>
    </nav>
  );
}
