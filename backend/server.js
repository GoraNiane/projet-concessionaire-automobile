const express = require('express');
const cors = require('cors');
const vehiclesRouter = require('./routes/vehicles');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/vehicles', vehiclesRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'auto-elite-api' });
});

app.listen(PORT, () => {
  console.log(`API Auto Elite démarrée sur http://localhost:${PORT}`);
});
