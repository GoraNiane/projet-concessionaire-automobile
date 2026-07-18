import { CarSilhouette, CheckIcon, HeartIcon, ClockIcon, RoadIcon } from './Icons.jsx';

const formatPrice = (value) =>
  new Intl.NumberFormat('fr-FR').format(value);

export default function VehicleCard({ vehicle }) {
  const {
    brand, model, year, mileage, transmission, price, verified,
    gradientFrom, gradientTo, strokeColor
  } = vehicle;

  return (
    <article className="vcard">
      <div
        className="vcard-media"
        style={{ background: `linear-gradient(160deg, ${gradientFrom}, ${gradientTo})` }}
      >
        {verified && (
          <div className="verified-ribbon">
            <CheckIcon />
            Vérifié
          </div>
        )}
        <button className="vcard-fav" aria-label="Ajouter aux favoris">
          <HeartIcon width="14" height="14" />
        </button>
        <CarSilhouette stroke={strokeColor} />
      </div>
      <div className="vcard-body">
        <h3>{brand} {model}</h3>
        <div className="vcard-specs">
          <span className="mono"><ClockIcon />{year}</span>
          <span className="mono"><RoadIcon />{formatPrice(mileage)} km</span>
          <span>{transmission}</span>
        </div>
        <div className="vcard-price mono">
          {formatPrice(price)} <small>FCFA</small>
        </div>
        <a href="#" className="vcard-cta">Voir l'annonce</a>
      </div>
    </article>
  );
}
