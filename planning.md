# Pokemon Game — Project Planning

> **Scope:** Mobile-first web app | React + Vite + Tailwind CSS | PokeAPI | LocalStorage | No AI

---

## Tech Stack & Libraries

| Kebutuhan | Pilihan | Alasan |
|---|---|---|
| Framework | React + Vite | Project requirement |
| Styling | Tailwind CSS v3 | Project requirement |
| Routing | `react-router-dom` v6 | Standar React routing |
| Animasi | CSS native `@keyframes` | Float sprite, pokeball spinner — tanpa library eksternal |
| State Global | React Context API | Ringan, cukup untuk scope ini |
| HTTP | Native `fetch` | Tidak perlu axios |
| Storage | Browser LocalStorage | Project requirement |
| Data Source | PokeAPI v2 (`https://pokeapi.co/api/v2/`) | Project requirement |

**Zero external animation library.**

---

## Folder Structure

```
src/
├── context/
│   ├── PokemonContext.jsx       # Global state: list pokemon hasil preload + auto-fetch on reload
│   ├── MyPokemonContext.jsx     # Global state: koleksi user dari LocalStorage
│   └── ThemeContext.jsx         # Dark mode state
│
├── pages/
│   ├── LandingPage.jsx          # Preload + click to continue
│   ├── HomePage.jsx             # List semua pokemon
│   ├── DetailPage.jsx           # Detail pokemon (variant: home | myPokemon)
│   ├── CatchPage.jsx            # Catch pokemon
│   └── MyPokemonPage.jsx        # Koleksi user
│
├── components/
│   ├── layout/
│   │   ├── TopBar.jsx           # Logo + Theme Switch
│   │   └── BottomNav.jsx        # Tab: Home | Catch | My Pokemon
│   │
│   ├── pokemon/
│   │   ├── PokemonCard.jsx      # Card reusable (variant: home | myPokemon)
│   │   └── PokemonDetail.jsx    # Detail reusable (variant: home | myPokemon)
│   │
│   └── ui/
│       ├── LoadingPokeball.jsx  # Spinner pokeball CSS saat preload
│       ├── Modal.jsx            # Nickname input + konfirmasi FREE
│       └── Toast.jsx            # Notif sukses tangkap
│
├── hooks/
│   ├── useMyPokemon.js          # CRUD LocalStorage
│   └── useDarkMode.js           # Toggle + persist theme
│
├── utils/
│   ├── catchLogic.js            # RNG logic 50%
│   └── localStorage.js          # Helper get/set/remove — dengan isClient guard + try/catch
│
├── App.jsx
├── main.jsx
└── vercel.json                  # SPA rewrite rule agar reload di semua route tidak 404
```

---

## Routing

| Path | Page | TopBar & BottomNav |
|---|---|---|
| `/` | LandingPage | ❌ Tidak muncul |
| `/home` | HomePage | ✅ |
| `/pokemon/:id` | DetailPage (variant: home) | ✅ |
| `/catch` | CatchPage | ✅ |
| `/my-pokemon` | MyPokemonPage | ✅ |
| `/my-pokemon/:id` | DetailPage (variant: myPokemon) | ✅ |

TopBar dan BottomNav **hanya render** di route selain `/`.

---

## Business Process

### FASE 1 — Landing Page

1. User buka app → tampil Landing Page
   - Visual center: Pikachu, judul "Pokemon", teks "Click to Continue"
   - Footer: *"Built for JDT purpose by Jepoyyyy"*
2. User klik "Click to Continue"
3. Trigger fetch `GET /pokemon?limit=151&offset=0`
4. Selama fetch → tampil **LoadingPokeball** spinner CSS animasi berputar
5. Setelah selesai → simpan ke `PokemonContext` → redirect ke `/home`

> Yang dipreload hanya list (name + url). Detail pokemon di-fetch on-demand.

---

### FASE 2 — Home Page

1. Ambil data dari `PokemonContext`
2. Jika `pokemonList` kosong (user reload langsung ke `/home`) → tampil `LoadingPokeball` sementara auto-fetch berjalan di `PokemonContext`
3. Render list `PokemonCard` variant `home` → sprite + pokemon.name
3. Sprite URL: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png`
4. ID diekstrak dari URL yang ada di response list PokeAPI
5. Click card → navigate ke `/pokemon/:id`

---

### FASE 3 — Catch Page

**State yang dikelola:**

```
currentPokemon   → object data pokemon yang aktif
catchAttempts    → number, mulai dari 0, reset tiap pokemon baru
phase            → 'appearing' | 'battle' | 'caught' | 'gone' | 'nickname'
```

**Layout Halaman:**
- **Banner atas:** `"[pokemon.name] IS APPEAR!!!"`
- **Center:** Sprite pokemon (GIF showdown / PNG + CSS float), background rerumputan
- **Banner bawah:** `"WHAT WILL YOU DO?"`
- **2 Button:** `[CATCH]` `[RUN]`

**Flow Logic:**

```
Masuk CatchPage
  └─ random index dari PokemonContext list
  └─ fetch detail pokemon tersebut
  └─ phase = 'appearing' → render layout

User klik [RUN]
  └─ random pokemon baru → fetch → reset state → ulang dari awal

User klik [CATCH]
  └─ catchAttempts + 1
  └─ RNG: Math.random() < 0.5

  BERHASIL (true)
    └─ phase = 'caught'
    └─ phase = 'nickname' → Modal input nama custom muncul
    └─ User submit nickname
    └─ Simpan ke LocalStorage
    └─ Toast: "You caught [pokemon.name]!"
    └─ Random pokemon baru → reset state → ulang

  GAGAL (false) dan catchAttempts < 5
    └─ Tampil teks: "Oh no! [pokemon.name] broke free!"
    └─ phase kembali ke 'battle'

  GAGAL dan catchAttempts >= 5
    └─ phase = 'gone'
    └─ Tampil teks: "[pokemon.name] ALREADY GONE"
    └─ Delay 3000ms
    └─ Random pokemon baru → reset state → ulang
```

---

### FASE 4 — My Pokemon Page

1. Baca koleksi dari LocalStorage via `MyPokemonContext`
2. Render list `PokemonCard` variant `myPokemon` → sprite + customName + pokemon.name
3. Click card → navigate ke `/my-pokemon/:id`
4. Render `PokemonDetail` variant `myPokemon`:
   - Custom name ditampilkan di atas
   - Detail dasar pokemon
   - Button **"FREE [customName]?"** di paling bawah
   - Click → tampil `Modal` konfirmasi
   - Konfirmasi → hapus dari LocalStorage → redirect ke `/my-pokemon`

---

## Component Architecture

### `PokemonCard.jsx`

```
props: { pokemon, variant }

variant === 'home'
  └─ sprite + pokemon.name

variant === 'myPokemon'
  └─ sprite + customName (besar) + pokemon.name (kecil di bawah)
```

### `PokemonDetail.jsx`

```
props: { pokemon, variant, customName? }

Konten dasar (berlaku untuk semua variant):
  - Sprite besar
  - Nama + ID (#001)
  - Tipe (badge warna per tipe)
  - Stats: HP, Attack, Defense, Speed
  - Height + Weight
  - Abilities

variant === 'myPokemon' → tambahan:
  - CustomName di atas nama asli
  - Button "FREE [customName]?" di paling bawah card
```

### `Modal.jsx`

```
props: { mode }

mode === 'nickname'
  └─ Input text nama custom + tombol Submit

mode === 'confirm-free'
  └─ Teks: "Yakin mau lepaskan [customName]?"
  └─ Button: [Ya, Lepaskan] [Tidak]
```

---

## Sprite Strategy

```
Catch Page:
  Primary  → GIF animasi showdown sprites
             URL: /sprites/pokemon/other/showdown/{id}.gif
  Fallback → official-artwork PNG + CSS @keyframes float

Home & My Pokemon:
  → official-artwork PNG (static, cukup)
```

**CSS float animation:**

```css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
.sprite-float {
  animation: float 2s ease-in-out infinite;
}
```

---

## LocalStorage Schema

**Key:** `my_pokemon`

```json
[
  {
    "id": 25,
    "name": "pikachu",
    "customName": "Kopi",
    "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    "types": ["electric"],
    "stats": {
      "hp": 35,
      "attack": 55,
      "defense": 40,
      "speed": 90
    },
    "height": 4,
    "weight": 60,
    "abilities": ["static", "lightning-rod"],
    "caughtAt": "2026-06-22T10:00:00Z"
  }
]
```

> Detail lengkap disimpan saat catch agar My Pokemon tidak perlu refetch PokeAPI.

---

## LocalStorage Utility — `utils/localStorage.js`

Semua akses localStorage **wajib** melalui helper ini. Guard `isClient` mencegah crash di environment tanpa `window` (SSR / future-proof), dan `try/catch` menangani private browsing yang memblokir storage.

```js
const isClient = typeof window !== 'undefined';

export const getItem = (key) => {
  if (!isClient) return null;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};

export const setItem = (key, value) => {
  if (!isClient) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* storage full atau diblokir private browsing */ }
};

export const removeItem = (key) => {
  if (!isClient) return;
  try {
    localStorage.removeItem(key);
  } catch { /* silent fail */ }
};
```

---

## PokemonContext — Self-Healing on Reload

`PokemonContext` tidak hanya menerima data dari landing page, tapi juga **auto-fetch** jika list kosong. Ini menangani kasus user reload langsung ke `/home`, `/catch`, dll.

```jsx
// context/PokemonContext.jsx
export function PokemonProvider({ children }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (pokemonList.length === 0) {
      setIsLoading(true);
      fetch('https://pokeapi.co/api/v2/pokemon?limit=151&offset=0')
        .then(res => res.json())
        .then(data => {
          setPokemonList(data.results);
          setIsLoading(false);
        })
        .catch(() => setIsLoading(false));
    }
  }, []);

  return (
    <PokemonContext.Provider value={{ pokemonList, isLoading }}>
      {children}
    </PokemonContext.Provider>
  );
}
```

Setiap page yang menggunakan `pokemonList` **wajib** guard loading state:

```jsx
const { pokemonList, isLoading } = useContext(PokemonContext);
if (isLoading || pokemonList.length === 0) return <LoadingPokeball />;
```

---

## Vercel Deployment — SPA Rewrite

Tanpa rewrite rule, reload di `/home` atau `/catch` akan menghasilkan **404 dari Vercel** karena server mencari file fisik di path tersebut.

`vercel.json` di root project:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Untuk Vite dev server, tambahkan di `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  server: {
    historyApiFallback: true,
  },
})
```

## Dark Mode

- `ThemeContext` toggle class `dark` di `<html>` element
- Persist ke `localStorage` key `theme`
- Tailwind config: `darkMode: 'class'`
- Toggle button di TopBar dengan icon matahari / bulan

---

## Lighthouse Optimization Plan

| Target | Strategi |
|---|---|
| Performance | Preload semua data di landing page, `React.lazy` + `Suspense` per page, `loading="lazy"` semua `<img>` |
| Accessibility | Semantic HTML (`<main>`, `<nav>`, `<article>`), `alt` text semua gambar, `aria-label` semua button icon |
| Best Practices | HTTPS via Vercel, no console errors di production |
| SEO | Meta title, description, viewport di `index.html` |

---

## Urutan Pengerjaan

```
Step 1  → Setup project: Vite + React + Tailwind + React Router
          └─ Tambah historyApiFallback: true di vite.config.js
          └─ Buat vercel.json dengan SPA rewrite rule
Step 2  → Setup utils/localStorage.js dengan isClient guard + try/catch
Step 3  → Setup Context: PokemonContext (self-healing), MyPokemonContext, ThemeContext
Step 4  → LandingPage: UI + fetch preload + LoadingPokeball spinner
Step 5  → Layout: TopBar + BottomNav (conditional render, tidak muncul di landing)
Step 6  → HomePage: render list dari PokemonContext + guard isLoading + PokemonCard variant home
Step 7  → DetailPage: fetch detail pokemon + PokemonDetail variant home
Step 8  → CatchPage: state machine + RNG logic + guard isLoading + sprite GIF + CSS float fallback
Step 9  → Modal: nickname input + konfirmasi FREE
Step 10 → MyPokemonPage: baca LocalStorage + PokemonCard variant myPokemon
Step 11 → DetailPage variant myPokemon: customName + FREE button + modal
Step 12 → Dark mode: ThemeContext + Tailwind dark class + toggle TopBar
Step 13 → Polish: Toast, empty state, error state, loading state per page
Step 14 → Lighthouse audit → fix issues
Step 15 → Deploy ke Vercel
```

---

## Catatan Penting

- Tidak ada external animation library (no framer-motion, no gsap)
- Semua animasi menggunakan CSS native `@keyframes`
- Tidak ada AI feature
- Mobile-first: desain dimulai dari viewport 375px
- Deploy target: Vercel
- **Reload-safe**: `PokemonContext` auto-fetch jika list kosong — semua page aman di-reload langsung
- **LocalStorage-safe**: semua akses via `utils/localStorage.js` dengan `isClient` guard + `try/catch`
- **Route-safe**: `vercel.json` rewrite + Vite `historyApiFallback` mencegah 404 saat reload di path manapun
