import express from 'express';
import { zivotinje } from '../data/zivotinje.js';
import { zahtjevi } from '../data/zahtjevi.js';

const router = express.Router();

// sve životinje
router.get('/', (req, res) => {
  res.status(200).json(zivotinje);
});

// jedna životinja jedan id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: 'Id mora biti broj' });
  }

  const zivotinja = zivotinje.find((zivotinja) => zivotinja.id === id);

  if (!zivotinja) {
    return res.status(404).json({ error: 'Životinja nije pronađena.' });
  }

  res.status(200).json(zivotinja);
});

// novi zahtjev
router.post('/:id/requests', (req, res) => {
  const zivotinjaId = Number(req.params.id);
  const zivotinja = zivotinje.find((zivotinja) => zivotinja.id === zivotinjaId);

  if (!zivotinja) {
    return res.status(404).json({ error: 'Životinja nije pronađena.' });
  }
  if (zivotinja.status !== 'dostupna') {
    return res.status(409).json({ error: 'Životinja je trenutno nedostupna  za udomljavanje.' });
  }

  const noviZahtjev = {
    id: zahtjevi.length + 1,
    zivotinjaId: zivotinjaId,
    korisnikId: 1,
    status: 'poslan',
    upitnik: req.body.upitnik,
    povijest: [{ status: 'poslan', vrijeme: new Date().toISOString(), komentar: '' }],
  };
  zahtjevi.push(noviZahtjev);

  res.status(201).json(noviZahtjev);
});

export default router;
