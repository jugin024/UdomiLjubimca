import express from 'express';
import cors from 'cors';
import { zivotinje } from './data/zivotinje.js';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// sve životinje
app.get('/api/animals', (req, res) => {
  res.status(200).json(zivotinje);
});

// jedna životinja po id-u
app.get('/api/animals/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: 'Id mora biti broj.' });
  }

  const zivotinja = zivotinje.find((zivotinja) => zivotinja.id === id);

  if (!zivotinja) {
    return res.status(404).json({ error: 'Životinja nije pronađena.' });
  }

  res.status(200).json(zivotinja);
});

export default app;
