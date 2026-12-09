import express from 'express';
import { body, validationResult } from 'express-validator';
import { korisnici } from '../data/korisnici.js';

const router = express.Router();

// provjera za  registraciju 
const provjereRegistracije = [
  body('ime').trim().notEmpty().withMessage('Ime je obavezno.'),
  body('prezime').trim().notEmpty().withMessage('Prezime je obavezno.'),
  body('email').trim().isEmail().withMessage('Email nije ispravan.'),
  body('lozinka').isLength({ min: 8 }).withMessage('Lozinka mora imati barem 8 znakova.'),
  body('lozinka').matches(/[0-9]/).withMessage('Lozinka mora imati barem jedan broj.'),
];

// provjere za prijavu
const provjerePrijave = [
  body('email').trim().isEmail().withMessage('Email nije ispravan.'),
  body('lozinka').notEmpty().withMessage('Lozinka je obavezna.'),
];

// dummy registracija 
router.post('/register', provjereRegistracije, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { ime, prezime, lozinka } = req.body;
  const email = req.body.email.toLowerCase();

  const postoji = korisnici.find((korisnik) => korisnik.email === email);
  if (postoji) {
    return res.status(409).json({ error: 'Korisnik s tim emailom već postoji.' });
  }

  const noviKorisnik = {
    id: korisnici.length + 1,
    ime,
    prezime,
    email,
    lozinka,
    uloga: 'udomitelj',
  };
  korisnici.push(noviKorisnik);

  res.status(201).json({ id: noviKorisnik.id, ime, prezime, email, uloga: noviKorisnik.uloga });
});

// prijava - dummy fejk token
router.post('/login', provjerePrijave, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const lozinka = req.body.lozinka;
  const email = req.body.email.toLowerCase();

  const korisnik = korisnici.find((korisnik) => korisnik.email === email);
  if (!korisnik || korisnik.lozinka !== lozinka) {
    return res.status(401).json({ error: 'Neispravan email ili lozinka.' });
  }

  res.status(200).json({
    token: 'mock-token-' + korisnik.id,
    korisnik: {
      id: korisnik.id,
      ime: korisnik.ime,
      prezime: korisnik.prezime,
      email: korisnik.email,
      uloga: korisnik.uloga,
    },
  });
});

export default router;
