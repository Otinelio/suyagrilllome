import { Link } from 'react-router-dom';
import { MessageCircle, ExternalLink, Instagram } from 'lucide-react';
import '../styles/layout.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="nav-logo-group">
            <span className="footer-brand">SUYA GRILL</span>
            <span className="footer-lome">LOMÉ · TOGO</span>
          </div>
          <p className="footer-tagline">La braise. L'épice. Le partage.</p>
        </div>

        <div className="footer-col">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/menu" className="footer-link">Menu</Link>
          <Link to="/about" className="footer-link">Notre histoire</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </div>

        <div className="footer-col">
          <div className="footer-socials">
            <a href="#" target="_blank" rel="noreferrer" className="footer-social whatsapp">
              <MessageCircle size={20} strokeWidth={1.5} />
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="footer-social">
              <ExternalLink size={20} strokeWidth={1.5} /> {/* TikTok Placeholder */}
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="footer-social">
              <Instagram size={20} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-legal">
        © {new Date().getFullYear()} Suya Grill Lomé · Tous droits réservés
      </div>
    </footer>
  );
}
