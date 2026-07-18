import { CheckIcon, ShieldIcon, WalletIcon, TestDriveIcon } from './Icons.jsx';

const TRUST_ITEMS = [
  { icon: CheckIcon, title: 'Inspection 120 points', text: 'Chaque véhicule est contrôlé avant publication.' },
  { icon: ShieldIcon, title: 'Garantie 6 mois', text: "Pièces et main-d'œuvre incluses." },
  { icon: WalletIcon, title: 'Financement local', text: 'Simulateur de crédit en FCFA disponible.' },
  { icon: TestDriveIcon, title: 'Essai gratuit', text: 'Réservez un créneau au showroom de Cocody.' }
];

export default function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="wrap trust-grid">
        {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
          <div className="trust-item" key={title}>
            <Icon />
            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
