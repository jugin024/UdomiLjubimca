import express from 'express';
import cors from 'cors';
import { zivotinje } from './data/zivotinje.js';
import { korisnici } from './data/korisnici.js';
import { zahtjevi } from './data/zahtjevi.js';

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

// dummy registracija 
app.post('/api/auth/register', (req, res) => {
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
app.post('/api/auth/login', (req, res) => {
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

// novi zahtjev
app.post('/api/animals/:id/requests', (req, res) => {
  const zivotinjaId = Number(req.params.id);
  const zivotinja = zivotinje.find((zivotinja) => zivotinja.id === zivotinjaId);

  if (!zivotinja) {
    return res.status(404).json({ error: 'Životinja nije pronađena.' });
  }
  if (zivotinja.status !== 'dostupna') {
    return res.status(409).json({ error: 'Životinja trenutno nije dostupna za udomljavanje.' });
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

// moji zahtjevi
app.get('/api/requests/mine', (req, res) => {
  const moji = zahtjevi.filter((zahtjev) => zahtjev.korisnikId === 1);
  res.status(200).json(moji);
});

// promjena statusa
app.patch('/api/requests/:id/status', (req, res) => {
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

export default app;
