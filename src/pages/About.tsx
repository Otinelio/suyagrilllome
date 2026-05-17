import { Flame, Sparkles, Users } from 'lucide-react';
import '../styles/about.css';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="about-hero">
        <img 
          src="https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=1200&q=80" 
          alt="Grill Master" 
          className="about-hero-img"
        />
        <div className="about-hero-overlay"></div>
        <div className="about-title-wrapper animate-slide-up">
          <h1 className="about-title">NOTRE HISTOIRE</h1>
        </div>
      </section>

      {/* Text Section */}
      <section className="about-text-section">
        <div className="about-text-content animate-slide-up" style={{ animationDelay: '150ms' }}>
          <p>
            Suya Grill Lomé n'est pas né d'une idée marketing, mais d'une obsession pour le feu. 
            Dans les rues d'Afrique de l'Ouest, le grill n'est pas seulement un mode de cuisson : 
            c'est un lieu de rassemblement, le cœur battant de la nuit.
          </p>
          <p>
            Nous avons voulu capturer l'énergie brute de ces soirées et l'élever à son niveau premium. 
            Notre viande est sélectionnée chaque matin, 100% fraîche, et notre mélange d'épices Yaji 
            est préparé sur place selon une recette qui a traversé les générations.
          </p>
          <p>
            Chaque brochette que nous servons porte en elle le goût fumé de l'authenticité et 
            la chaleur de notre accueil. Nous ne faisons pas de compromis sur la braise.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="about-quote-section">
        <div className="about-quote-box animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="about-quote-text">"Le suya n'est pas un plat. C'est une invitation."</div>
          <div className="about-quote-author">— L'équipe Suya Grill Lomé</div>
        </div>
      </section>

      {/* Pillars */}
      <section className="about-pillars">
        <div className="pillar-item animate-slide-up" style={{ animationDelay: '100ms' }}>
          <Flame size={32} color="var(--accent-orange)" strokeWidth={1.5} />
          <h3 className="pillar-title">FEU</h3>
          <p className="pillar-desc">
            Le charbon de bois est notre seul allié. Il demande de la patience, de l'attention et un 
            savoir-faire instinctif pour obtenir cette saisie parfaite qui emprisonne les jus.
          </p>
        </div>
        <div className="pillar-item animate-slide-up" style={{ animationDelay: '200ms' }}>
          <Sparkles size={32} color="var(--accent-orange)" strokeWidth={1.5} />
          <h3 className="pillar-title">ÉPICE</h3>
          <p className="pillar-desc">
            Le yaji est l'âme du suya. Notre mélange maison compte 12 épices torréfiées, 
            broyées et dosées pour révéler la viande sans jamais l'écraser.
          </p>
        </div>
        <div className="pillar-item animate-slide-up" style={{ animationDelay: '300ms' }}>
          <Users size={32} color="var(--accent-orange)" strokeWidth={1.5} />
          <h3 className="pillar-title">PARTAGE</h3>
          <p className="pillar-desc">
            On ne mange pas le suya seul. C'est une cuisine de l'abondance, conçue pour 
            les grandes tablées, les rires forts et les fins de soirée qui s'étirent.
          </p>
        </div>
      </section>
    </div>
  );
}
