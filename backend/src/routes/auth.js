import express from 'express';
import { korisnici } from '../data/korisnici.js';

const router = express.Router();

// dummy registracija 
router.post('/register', (req, res) => {
  const { ime, prezime, email, lozinka } = req.body;

  if (!ime || !prezime || !email || !lozinka) {
    return res.status(400).json({ error: 'Sva polja su obavezna.' });
  }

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
router.post('/login', (req, res) => {
  const { email, lozinka } = req.body;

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
