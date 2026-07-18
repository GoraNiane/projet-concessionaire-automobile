import { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import VehicleGrid from './components/VehicleGrid.jsx';
import TrustStrip from './components/TrustStrip.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [filters, setFilters] = useState({
    q: '',
    maxBudget: '',
    transmission: 'Toutes',
    minYear: ''
  });

  // Remonté depuis SearchCard (dans Hero) au clic sur "Rechercher"
  const handleSearch = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  return (
    <>
      <Header />
      <Hero onSearch={handleSearch} />
      <VehicleGrid filters={filters} />
      <TrustStrip />
      <Footer />
    </>
  );
}
