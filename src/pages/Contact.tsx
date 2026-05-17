import { useEffect, useState } from 'react';
import { MapPin, Clock, MessageCircle, ExternalLink, Instagram } from 'lucide-react';
import { getRestaurantData } from '../data/store';
import '../styles/contact.css';

export default function Contact() {
  const data = getRestaurantData();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Simple check for open/closed status based on Togolese time (GMT)
    // Mar-Sam 18h-23h
    const checkStatus = () => {
      const now = new Date();
      // Togo is GMT+0, so getUTCDay/Hours is fine
      const day = now.getUTCDay();
      const hour = now.getUTCHours();
      
      // Tuesday(2) to Saturday(6)
      if (day >= 2 && day <= 6) {
        if (hour >= 18 && hour < 23) {
          setIsOpen(true);
          return;
        }
      }
      setIsOpen(false);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="contact-page animate-slide-up">
      <div className="contact-info-col">
        <h1 className="contact-title">CONTACT & ACCÈS</h1>
        
        <div className="contact-items">
          <div className="contact-item">
            <div className="contact-icon-wrapper">
              <MapPin size={18} color="var(--accent-orange)" strokeWidth={1.5} />
            </div>
            <div className="contact-item-content">
              <span className="contact-item-text">{data.restaurant.address}</span>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon-wrapper">
              <Clock size={18} color="var(--accent-orange)" strokeWidth={1.5} />
            </div>
            <div className="contact-item-content">
              <span className="contact-item-text">{data.restaurant.hours}</span>
              <div>
                {isOpen ? (
                  <span className="status-badge status-open">OUVERT ACTUELLEMENT</span>
                ) : (
                  <span className="status-badge status-closed">FERMÉ ACTUELLEMENT</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <a 
          href={`https://wa.me/${data.restaurant.whatsapp.replace(/[^0-9]/g, '')}`} 
          target="_blank" 
          rel="noreferrer"
          className="contact-whatsapp-btn"
        >
          <MessageCircle size={20} color="#FFFFFF" strokeWidth={2} />
          COMMANDER SUR WHATSAPP
        </a>

        <div className="contact-socials">
          <a href="#" className="contact-social-link" target="_blank" rel="noreferrer" title="TikTok">
            <ExternalLink size={20} strokeWidth={1.5} />
          </a>
          <a href="#" className="contact-social-link" target="_blank" rel="noreferrer" title="Facebook">
            <ExternalLink size={20} strokeWidth={1.5} />
          </a>
          <a href="#" className="contact-social-link" target="_blank" rel="noreferrer" title="Instagram">
            <Instagram size={20} strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <div className="contact-image-col">
        <img 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80" 
          alt="Suya Grill Lomé Location" 
        />
      </div>
    </div>
  );
}
