const express = require('express');
const router = express.Router();
const vehicles = require('../data/vehicles.json');

// GET /api/vehicles
// Filtres optionnels via query string : q, maxBudget, transmission, minYear
router.get('/', (req, res) => {
  const { q, maxBudget, transmission, minYear } = req.query;
  let result = [...vehicles];

  if (q) {
    const term = q.toLowerCase();
    result = result.filter(v =>
      `${v.brand} ${v.model}`.toLowerCase().includes(term)
    );
  }

  if (maxBudget) {
    result = result.filter(v => v.price <= Number(maxBudget));
  }

  if (transmission && transmission !== 'Toutes') {
    result = result.filter(v => v.transmission === transmission);
  }

  if (minYear) {
    result = result.filter(v => v.year >= Number(minYear));
  }

  res.json(result);
});

// GET /api/vehicles/:id
router.get('/:id', (req, res) => {
  const vehicle = vehicles.find(v => v.id === Number(req.params.id));
  if (!vehicle) {
    return res.status(404).json({ message: "Véhicule introuvable." });
  }
  res.json(vehicle);
});

module.exports = router;
