import { useEffect, useState } from 'react';
import VehicleCard from './VehicleCard.jsx';
import { ArrowRightIcon } from './Icons.jsx';

export default function VehicleGrid({ filters }) {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set('q', filters.q);
    if (filters.maxBudget) params.set('maxBudget', filters.maxBudget);
    if (filters.transmission) params.set('transmission', filters.transmission);
    if (filters.minYear) params.set('minYear', filters.minYear);

    setLoading(true);
    setError(null);

    fetch(`/api/vehicles?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Erreur réseau');
        return res.json();
      })
      .then((data) => setVehicles(data))
      .catch(() => setError("Impossible de charger les véhicules pour le moment."))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <section className="section" id="catalogue">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Sélection vérifiée</div>
            <h2 className="display">Nos coups de cœur</h2>
          </div>
          <a href="#" className="section-link">
            Voir tout le catalogue
            <ArrowRightIcon width="13" height="13" />
          </a>
        </div>

        <div className="vehicle-grid">
          {loading && <p className="vehicle-empty">Chargement des véhicules...</p>}
          {!loading && error && <p className="vehicle-empty">{error}</p>}
          {!loading && !error && vehicles.length === 0 && (
            <p className="vehicle-empty">Aucun véhicule ne correspond à votre recherche.</p>
          )}
          {!loading && !error && vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
