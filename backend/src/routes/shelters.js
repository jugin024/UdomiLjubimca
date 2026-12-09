import express from 'express';
import { azili } from '../data/azili.js';
import { zivotinje } from '../data/zivotinje.js';

const router = express.Router();

// svi azili
router.get('/', (req, res) => {
  res.status(200).json(azili);
});

// jedan azil po id-u, zajedno s njegovim životinjama
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: 'Id mora biti broj.' });
  }

  const azil = azili.find((azil) => azil.id === id);

  if (!azil) {
    return res.status(404).json({ error: 'Azil nije pronađen.' });
  }

  const zivotinjeAzila = zivotinje.filter((zivotinja) => zivotinja.azilId === id);

  res.status(200).json({ ...azil, zivotinje: zivotinjeAzila });
});

export default router;
