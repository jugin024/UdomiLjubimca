import express from 'express';
import { zahtjevi } from '../data/zahtjevi.js';

const router = express.Router();

// moji zahtjevi
router.get('/mine', (req, res) => {
  const moji = zahtjevi.filter((zahtjev) => zahtjev.korisnikId === 1);
  res.status(200).json(moji);
});

// promjena statusa
router.patch('/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const { status, komentar } = req.body;

  const statusi = [
    'poslan',
    'u_obradi',
    'dogovoren_posjet',
    'odobren',
    'odbijen',
    'povucen',
    'otkazan',
    'udomljeno',
  ];

  const zahtjev = zahtjevi.find((zahtjev) => zahtjev.id === id);
  if (!zahtjev) {
    return res.status(404).json({ error: 'Zahtjev nije pronađen.' });
  }
  if (!statusi.includes(status)) {
    return res.status(400).json({ error: 'Nepoznat status.' });
  }

  zahtjev.status = status;
  zahtjev.povijest.push({
    status: status,
    vrijeme: new Date().toISOString(),
    komentar: komentar || '',
  });

  res.status(200).json(zahtjev);
});

export default router;
