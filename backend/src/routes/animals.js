import express from 'express';
import { body, validationResult } from 'express-validator';
import { zivotinje } from '../data/zivotinje.js';
import { zahtjevi } from '../data/zahtjevi.js';

const router = express.Router();

// provjere za upitnik kod slanja zahtjeva
const provjereZahtjeva = [
  body('upitnik.stanovanje')
    .isIn(['stan', 'kuća'])
    .withMessage('Stanovanje mora biti stan ili kuća.'),
  body('upitnik.imaDvoriste')
    .isBoolean()
    .withMessage('Polje imaDvoriste mora biti true ili false.'),
  body('upitnik.poruka')
    .isLength({ max: 500 })
    .withMessage('Poruka smije imati najviše 500 znakova.'),
];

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
router.post('/:id/requests', provjereZahtjeva, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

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
    // spremamo samo polja upitnika koja poznajemo, ostalo ignoriramo
    upitnik: {
      stanovanje: req.body.upitnik.stanovanje,
      imaDvoriste: req.body.upitnik.imaDvoriste,
      drugeZivotinje: req.body.upitnik.drugeZivotinje,
      iskustvo: req.body.upitnik.iskustvo,
      poruka: req.body.upitnik.poruka,
    },
    povijest: [{ status: 'poslan', vrijeme: new Date().toISOString(), komentar: '' }],
  };
  zahtjevi.push(noviZahtjev);

  res.status(201).json(noviZahtjev);
});

export default router;
