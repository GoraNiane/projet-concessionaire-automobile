import { HeartIcon } from './Icons.jsx';

const NAV_LINKS = [
  { label: 'Accueil', active: true },
  { label: 'Véhicules' },
  { label: 'Financement' },
  { label: 'Services' },
  { label: 'Contact' },
  { label: 'À propos' }
];

export default function Header() {
  return (
    <header>
      <div className="header-inner">
        <div className="logo">
          <div className="logo-mark">AE</div>
          <div className="logo-text">AUTO ELITE</div>
        </div>
        <nav>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href="#" className={link.active ? 'active' : ''}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href="#" className="icon-btn" aria-label="Favoris">
            <HeartIcon width="16" height="16" />
          </a>
          <a href="#" className="btn-ghost">Réserver un essai</a>
        </div>
      </div>
    </header>
  );
}
