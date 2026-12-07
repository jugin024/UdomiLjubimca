// Dummy zahtjevi 
export const zahtjevi = [
  {
    id: 1,
    zivotinjaId: 3,
    korisnikId: 1,
    status: 'u_obradi',
    upitnik: {
      stanovanje: 'kuća',
      imaDvoriste: true,
      drugeZivotinje: 'nema',
      iskustvo: 'imali smo psa 10 godina',
      poruka: 'Luna bi kod nas imala veliko ograđeno  dvorište.',
    },
    povijest: [
      { status: 'poslan', vrijeme: '2026-12-01T10:00:00Z', komentar: '' },
      { status: 'u_obradi', vrijeme: '2026-12-02T09:30:00Z', komentar: 'Pregledavamo formular.' },
    ],
  },
  {
    id: 2,
    zivotinjaId: 10,
    korisnikId: 1,
    status: 'poslan',
    upitnik: {
      stanovanje: 'stan',
      imaDvoriste: false,
      drugeZivotinje: 'jedna mačka',
      iskustvo: 'prvi put',
      poruka: 'Imam akvarij od 120 litara.',
    },
    povijest: [{ status: 'poslan', vrijeme: '2026-12-03T15:00:00Z', komentar: '' }],
  },
];
