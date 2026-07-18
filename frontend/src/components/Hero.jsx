import SearchCard from './SearchCard.jsx';
import { ArrowRightIcon, CheckIcon } from './Icons.jsx';

export default function Hero({ onSearch }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">Concessionnaire certifié — Abidjan</div>
            <h1 className="display">
              Votre prochaine<br />voiture, <em>simplement</em>.
            </h1>
            <p>
              Parcourez notre sélection de véhicules neufs et d'occasion, tous
              inspectés sur 120 points avant mise en ligne.
            </p>
            <div className="hero-ctas">
              <a href="#catalogue" className="btn-primary">
                Explorer le catalogue
                <ArrowRightIcon width="15" height="15" />
              </a>
              <a href="#" className="btn-secondary-hero">Comment ça marche</a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><b>340+</b><span>Véhicules vérifiés</span></div>
              <div className="hero-stat"><b>4.8/5</b><span>Note des clients</span></div>
              <div className="hero-stat"><b>12 ans</b><span>D'expérience</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="verified-tag">
              <CheckIcon width="13" height="13" />
              Inspection 120 points
            </div>
          </div>
        </div>

        <SearchCard onSearch={onSearch} />
      </div>
    </section>
  );
}
