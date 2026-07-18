import { useState } from 'react';
import { SearchIcon } from './Icons.jsx';

const BUDGET_OPTIONS = [
  { label: 'Tout budget', value: '' },
  { label: '≤ 10 M FCFA', value: '10000000' },
  { label: '≤ 20 M FCFA', value: '20000000' },
  { label: '≤ 30 M FCFA', value: '30000000' }
];

const TRANSMISSION_OPTIONS = ['Toutes', 'Automatique', 'Manuelle'];

const YEAR_OPTIONS = [
  { label: 'Toutes', value: '' },
  { label: '2024', value: '2024' },
  { label: '2022', value: '2022' },
  { label: '2020', value: '2020' }
];

export default function SearchCard({ onSearch }) {
  const [q, setQ] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [transmission, setTransmission] = useState('Toutes');
  const [minYear, setMinYear] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSearch({ q, maxBudget, transmission, minYear });
  };

  return (
    <form className="search-card" onSubmit={submit}>
      <div className="field-group">
        <label htmlFor="q">Rechercher</label>
        <input
          id="q"
          type="text"
          placeholder="Marque, modèle, mots-clés..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="field-group">
        <label htmlFor="maxBudget">Budget max</label>
        <select id="maxBudget" value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="transmission">Transmission</label>
        <select id="transmission" value={transmission} onChange={(e) => setTransmission(e.target.value)}>
          {TRANSMISSION_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="minYear">Année min.</label>
        <select id="minYear" value={minYear} onChange={(e) => setMinYear(e.target.value)}>
          {YEAR_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="search-btn">
        <SearchIcon width="15" height="15" />
        Rechercher
      </button>
    </form>
  );
}
