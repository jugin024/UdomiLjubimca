import express from 'express';
import { body, validationResult } from 'express-validator';
import { zahtjevi } from '../data/zahtjevi.js';

const router = express.Router();

// provjere za promjenu statusa
const provjereStatusa = [
  body('status').notEmpty().withMessage('Status je obavezan.'),
  body('komentar').isLength({ max: 500 }).withMessage('Komentar smije imati najviše 500 znakova.'),
];

// moji zahtjevi
router.get('/mine', (req, res) => {
  const moji = zahtjevi.filter((zahtjev) => zahtjev.korisnikId === 1);
  res.status(200).json(moji);
});

// promjena statusa
router.patch('/:id/status', provjereStatusa, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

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
