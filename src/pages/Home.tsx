import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle, Flame, UtensilsCrossed } from 'lucide-react';
import { getRestaurantData } from '../data/store';
import '../styles/home.css';

function AnimatedCounter({ end, duration = 1500, trigger }: { end: number, duration?: number, trigger: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOut cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [trigger, end, duration]);

  return <span>{count}</span>;
}

export default function Home() {
  const data = getRestaurantData();
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-bg"></div>
        <div className="home-hero-content">
          <span className="hero-subtitle">RESTAURANT GRILL · LOMÉ TOGO</span>
          <h1 className="hero-title">SUYA<br/>GRILL</h1>
          <p className="hero-tagline">{data.restaurant.tagline}</p>
          
          <div className="hero-ctas">
            <Link to="/menu">
              <button className="btn-primary">Voir le menu</button>
            </Link>
            <a 
              href={`https://wa.me/${data.restaurant.whatsapp.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noreferrer"
              className="btn-secondary"
            >
              <MessageCircle size={16} color="#25D366" />
              Commander sur WhatsApp
            </a>
          </div>
        </div>
        
        <div className="scroll-indicator animate-bounce-soft">
          <ChevronDown size={32} strokeWidth={1.5} />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" ref={statsRef}>
        <div className="stat-item">
          <Flame size={32} className="stat-icon" strokeWidth={1.5} />
          <div className="stat-content">
            <span className="stat-number">
              <AnimatedCounter end={500} trigger={statsVisible} />+
            </span>
            <span className="stat-label">grillades par soir</span>
          </div>
        </div>
        <div className="stat-item">
          <Flame size={32} className="stat-icon" strokeWidth={1.5} />
          <div className="stat-content">
            <span className="stat-number">
              <AnimatedCounter end={12} trigger={statsVisible} />
            </span>
            <span className="stat-label">épices dans notre suya</span>
          </div>
        </div>
        <div className="stat-item">
          <Flame size={32} className="stat-icon" strokeWidth={1.5} />
          <div className="stat-content">
            <span className="stat-number">
              <AnimatedCounter end={100} trigger={statsVisible} />%
            </span>
            <span className="stat-label">viande fraîche</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="feature-card animate-slide-up" style={{ animationDelay: '100ms' }}>
          <UtensilsCrossed size={28} color="var(--accent-orange)" strokeWidth={1.5} />
          <h3 className="feature-title">Suya Signature</h3>
          <p className="feature-desc">Notre marinade secrète au yaji, perfectionnée pour un équilibre parfait entre chaleur et saveur.</p>
        </div>
        <div className="feature-card animate-slide-up" style={{ animationDelay: '200ms' }}>
          <Flame size={28} color="var(--accent-orange)" strokeWidth={1.5} />
          <h3 className="feature-title">Braises authentiques</h3>
          <p className="feature-desc">Une cuisson traditionnelle au charbon de bois qui donne ce goût fumé inimitable.</p>
        </div>
        <div className="feature-card animate-slide-up" style={{ animationDelay: '300ms' }}>
          <MessageCircle size={28} color="var(--accent-orange)" strokeWidth={1.5} />
          <h3 className="feature-title">Commande WhatsApp</h3>
          <p className="feature-desc">Simple, direct et humain. Commandez en un clic et suivez la préparation de vos plats.</p>
        </div>
      </section>

      {/* Collage */}
      <section className="collage-section">
        <div className="collage-item collage-item-large">
          <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" alt="Suya skewers" />
          <div className="collage-item-overlay"></div>
        </div>
        <div className="collage-col-2">
          <div className="collage-item">
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" alt="Grill fire" />
            <div className="collage-item-overlay"></div>
          </div>
          <div className="collage-item">
            <img src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=600&q=80" alt="Chef cooking" />
            <div className="collage-item-overlay"></div>
          </div>
        </div>
      </section>

      {/* Partial Footer CTA */}
      <section className="partial-footer">
        <h2 className="partial-footer-quote">"Certains cuisinent. Nous brûlons."</h2>
        <Link to="/menu">
          <button className="btn-primary btn-partial">Commander maintenant</button>
        </Link>
      </section>
    </div>
  );
}
