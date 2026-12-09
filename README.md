# UdomiLjubimca

Tim: WA398 Eugen Bučko

- Fakultet informatike u Puli
- Kolegij: Web aplikacije
- Mentor: izv. prof. dr. sc. Nikola Tanković

Web aplikacija koja povezuje azile za životinje i ljude koji žele udomiti ljubimca. Udomitelji pregledavaju životinje i šalju zahtjeve za udomljavanje, a djelatnici azila objavljuju životinje i obrađuju poslane zahtjeve.

## Live

- Frontend: (dolazi nakon deploya)
- API: (dolazi nakon deploya)

## Pokretanje

Potreban je Node 22 ili noviji. Backend i frontend se pokreću svaki u svom individualnom terminalu.

```
cd backend
npm install
copy .env.example .env
npm run dev
```

```
cd frontend
npm install
npm run dev
```

Backend se digne na `http://localhost:3000`, frontend na `http://localhost:5173`. Za sad u `.env` nije potrebno ništa mijenjati, baza se još ne koristi.

## Tehnologije

Vue 3, Vue Router, Tailwind CSS, Vite, Node.js, Express, express-validator, MongoDB Atlas dolazi kasnije

## Testni računi (dummy podaci)

Svi imaju lozinku `lozinka123`.

| Uloga     | Email          | Azil              |
| --------- | -------------- | ----------------- |
| udomitelj | ana@mail.hr    | –                 |
| djelatnik | marko@azil.hr  | 1 (Azil Šapica)   |
| djelatnik | petra@azil.hr  | 2 (Azil Njuškica) |
| admin     | admin@admin.hr | –                 |

## API

Backend je zasad samo mock. Podaci su u `backend/src/data/` i drže se u memoriji, tako da se nakon reboota servera sve vrati na početno. Prijava još ne radi pravi token pa se za zahtjeve uvijek uzima da je prijavljena Ana sa id 1.

Sve testirano se nalazi u Postman kolekciji `docs/UdomiLjubimca.postman_collection.json`. Potreban je import u Postman a `baseUrl` je već postavljen na localhost:3000. U mapi Edge cases su zahtjevi koji namjerno vraćaju potencijalne greške u produkciji.

### Rute

| Metoda | Ruta                        | Što radi                         | OK  | Greške        |
| ------ | --------------------------- | -------------------------------- | --- | ------------- |
| GET    | `/health`                   | provjera radi li server          | 200 | –             |
| GET    | `/api/animals`              | sve životinje                    | 200 | –             |
| GET    | `/api/animals/:id`          | pojedinačna životinja            | 200 | 400, 404      |
| POST   | `/api/animals/:id/requests` | novi zahtjev za udomljavanje     | 201 | 400, 404, 409 |
| POST   | `/api/auth/register`        | registracija udomitelja          | 201 | 400, 409      |
| POST   | `/api/auth/login`           | prijava                          | 200 | 400, 401      |
| GET    | `/api/requests/mine`        | moji zahtjevi                    | 200 | –             |
| PATCH  | `/api/requests/:id/status`  | promjena statusa zahtjeva        | 200 | 400, 404      |
| GET    | `/api/shelters`             | svi azili                        | 200 | –             |
| GET    | `/api/shelters/:id`         | jedan azil zajedno s životinjama | 200 | 400, 404      |

U slučaju greške, server vraća `{ "error": "..." }` s porukom, npr. `{ "error": "Životinja nije pronađena." }`. Ako je problem u validaciji (express-validator), vraća se 400 i lista grešaka:

```json
{
  "errors": [
    {
      "type": "field",
      "value": "iva@mail",
      "msg": "Email nije ispravan.",
      "path": "email",
      "location": "body"
    }
  ]
}
```

Nepostojeća ruta vraća 404 `"Ruta ne postoji."`, a ako server izgubi konekciju, 500 `"Greška na poslužitelju."`.

### Životinje

`GET /api/animals/:id` vraća pojedinačnu životinju:

```json
{
  "id": 2,
  "ime": "Puci",
  "vrsta": "mačka",
  "pasmina": "europska kratkodlaka",
  "spol": "ženski",
  "dob": 2,
  "velicina": "mala",
  "opis": "Mirna, voli kamin ili radijator.",
  "slike": ["/slike/puci.jpg"],
  "status": "dostupna",
  "azilId": 1
}
```

Status životinje može biti `dostupna`, `rezervirana` ili `udomljena`. Slike su u `frontend/public/slike/`. Ako id nije broj se dobije 400, a ako životinje uopće nema tada 404.

### Registracija i prijava

`POST /api/auth/register`:

```json
{
  "ime": "Iva",
  "prezime": "Ivić",
  "email": "iva@mail.hr",
  "lozinka": "lozinka12"
}
```

Ime i prezime ne smiju biti prazni, email mora biti ispravan, a lozinka mora imati barem 8 znakova i barem jedan broj. Email se sprema malim slovima. Ako je sve uredno vraća se 201 i novi korisnik (bez lozinke) s ulogom `udomitelj`. Ako email već postoji vraća se 409.

`POST /api/auth/login`:

```json
{ "email": "ana@mail.hr", "lozinka": "lozinka123" }
```

Vraća 200 s tokenom i podacima o korisniku:

```json
{
  "token": "mock-token-1",
  "korisnik": {
    "id": 1,
    "ime": "Ana",
    "prezime": "Anić",
    "email": "ana@mail.hr",
    "uloga": "udomitelj"
  }
}
```

Token je zasada mock, JWT dolazi kasnije. Kriva lozinka ili nepostojeći email daju 401, a prazna lozinka ili neispravan email 400.

### Zahtjevi za udomljavanje

`POST /api/animals/:id/requests` šalje upitnik:

```json
{
  "upitnik": {
    "stanovanje": "stan",
    "imaDvoriste": false,
    "drugeZivotinje": "nema",
    "iskustvo": "prvi put",
    "poruka": "Radim od kuće."
  }
}
```

`stanovanje` mora biti `stan` ili `kuća`, `imaDvoriste` true ili false, a poruka može imati najviše 500 znakova. Ostala polja koja nisu u upitniku se ignoriraju. Novi zahtjev dobije status `poslan` i prvi zapis u `povijest`, i vraća se 201. Ako životinja ne postoji dobija se 404, a ako je već rezervirana ili udomljena 409.

`PATCH /api/requests/:id/status` mijenja status, komentar nije obavezan:

```json
{ "status": "dogovoren_posjet", "komentar": "Subota u 10h" }
```

Vraća cijeli zahtjev, a svaka promjena se dodaje u `povijest` (status, vrijeme i komentar). Mogući statusi su `poslan`, `u_obradi`, `dogovoren_posjet`, `odobren`, `odbijen`, `povucen`, `otkazan` i `udomljeno`. Prazan ili nepoznat status daje 400, kao i komentar dulji od 500 znakova. Ako zahtjev ne postoji, 404.

### Azili

`GET /api/shelters/:id` vraća azil i sve njegove životinje (ovdje skraćeno):

```json
{
  "id": 1,
  "naziv": "Azil Šapica",
  "grad": "Pula",
  "adresa": "Ulica Marka Marulića bb",
  "telefon": "052 111 111",
  "zivotinje": [{ "id": 1, "ime": "Rex", "azilId": 1 }]
}
```

Isto kao kod životinja, 400 ako id nije broj i 404 ako azil ne postoji.

## To do

- MongoDB Atlas umjesto dummy podataka
- pravi JWT token i bcrypt za lozinke
- djelatnik vidi i obrađuje samo životinje i zahtjeve svog azila
- kad se zahtjev odobri, životinja se rezervira, a ostali otvoreni zahtjevi se odbiju (u transakciji)
- dodavanje, uređivanje i brisanje životinja, pretraga, filtri i paginacija
