# Pokemon App — 2-Phase Build Workflow

> **Philosophy:** Logic first, UI second. Get it working, then make it beautiful.

---

## PHASE 1: LOGIC & FUNCTIONALITY (MVP)

**Goal:** Fully functional app with minimal styling. Focus on data flow, state management, and business logic.

### P1.1 — Foundation Setup

```bash
# Initialize project
npm create vite@latest . -- --template react
npm install react-router-dom

# Tailwind (minimal for now, just defaults)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Files to create:**
- `vite.config.js` — add `historyApiFallback: true`
- `vercel.json` — SPA rewrite rule
- `tailwind.config.js` — basic setup (no theming yet)

**Verify:** `npm run dev` works

---

### P1.2 — Utils & Helpers (Logic Foundation)

**Create:**

**`src/utils/localStorage.js`**
```javascript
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
  } catch {}
};

export const removeItem = (key) => {
  if (!isClient) return;
  try {
    localStorage.removeItem(key);
  } catch {}
};
```

**`src/utils/catchLogic.js`**
```javascript
export const attemptCatch = () => {
  return Math.random() < 0.5; // 50% success rate
};

export const shouldPokemonFlee = (attempts) => {
  return attempts >= 5;
};
```

**Verify:** Import and test in browser console

---

### P1.3 — Context Layer (State Management)

**Create:**

**`src/context/PokemonContext.jsx`**
- State: `pokemonList`, `isLoading`
- Auto-fetch if empty (self-healing)
- Fetch `https://pokeapi.co/api/v2/pokemon?limit=151&offset=0`

**`src/context/MyPokemonContext.jsx`**
- State: `myPokemon` (from LocalStorage)
- Actions: `addPokemon`, `removePokemon`
- Key: `my_pokemon`

**`src/context/ThemeContext.jsx`** (defer to Phase 2 if pressed for time)
- State: `theme` ('light' | 'dark')
- Action: `toggleTheme`
- Persist to LocalStorage

**Verify:** 
```javascript
// In browser console:
console.log(useContext(PokemonContext)) // should show list after fetch
```

---

### P1.4 — Routing Structure

**`src/App.jsx`**
```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <PokemonProvider>
      <MyPokemonProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/pokemon/:id" element={<DetailPage />} />
            <Route path="/catch" element={<CatchPage />} />
            <Route path="/my-pokemon" element={<MyPokemonPage />} />
            <Route path="/my-pokemon/:id" element={<DetailPage />} />
          </Routes>
        </BrowserRouter>
      </MyPokemonProvider>
    </PokemonProvider>
  );
}
```

**Verify:** Routes render (even if empty)

---

### P1.5 — Core Pages (Logic Only, No Styling)

**Create these as functional shells:**

**`src/pages/LandingPage.jsx`**
- Button "Click to Continue"
- On click: fetch pokemon list → save to context → navigate to `/home`
- Show loading state during fetch

**`src/pages/HomePage.jsx`**
- Fetch `pokemonList` from context
- If loading: show "Loading..."
- Map over list → display pokemon name + ID (no cards yet, just `<div>`)
- Click → navigate to `/pokemon/:id`

**`src/pages/DetailPage.jsx`**
- Get `id` from URL params
- Fetch `https://pokeapi.co/api/v2/pokemon/${id}`
- Display: name, types, stats, height, weight, abilities (raw text, no styling)
- If route is `/my-pokemon/:id` → show custom name + FREE button

**`src/pages/CatchPage.jsx`**
- State: `currentPokemon`, `catchAttempts`, `phase`
- On mount: random pokemon from context → fetch detail
- Buttons: [CATCH] [RUN]
- CATCH logic:
  - Increment `catchAttempts`
  - Call `attemptCatch()`
  - Success → prompt for nickname → save to LocalStorage → new pokemon
  - Fail + attempts < 5 → show "broke free" → stay in battle
  - Fail + attempts >= 5 → show "gone" → new pokemon after delay
- RUN logic: new random pokemon

**`src/pages/MyPokemonPage.jsx`**
- Fetch `myPokemon` from context
- Map over list → display custom name + pokemon name (no cards yet)
- Click → navigate to `/my-pokemon/:id`

**Verify:** All pages render and logic flows work (even if ugly)

---

### P1.6 — Modal Logic

**`src/components/ui/Modal.jsx`**
```javascript
// Props: isOpen, onClose, children
// If !isOpen → return null
// Render children in a centered overlay
// Click outside or ESC key → onClose()
```

**Use cases:**
- Nickname input after catch
- Confirm FREE pokemon

**Verify:** Modal opens/closes, form submission works

---

### P1.7 — Layout Components (Minimal)

**`src/components/layout/TopBar.jsx`**
- Logo text "Pokemon"
- Theme toggle button (if ThemeContext done)

**`src/components/layout/BottomNav.jsx`**
- Links: Home | Catch | My Pokemon
- Conditional render: hide on `/` route

**Update `App.jsx`:**
```javascript
const Layout = () => {
  const location = useLocation();
  const showLayout = location.pathname !== '/';
  
  return (
    <>
      {showLayout && <TopBar />}
      <main>
        <Outlet />
      </main>
      {showLayout && <BottomNav />}
    </>
  );
};
```

**Verify:** Layout shows/hides correctly

---

### P1.8 — Data Flow Testing

**Test scenarios:**
1. ✅ Fresh load → landing → preload → home → list shows
2. ✅ Direct URL to `/home` → auto-fetch → list shows
3. ✅ Catch pokemon → nickname → appears in My Pokemon
4. ✅ Free pokemon → removed from My Pokemon
5. ✅ Reload `/my-pokemon` → persisted collection loads
6. ✅ Catch attempts > 5 → pokemon flees
7. ✅ Run button → new pokemon appears

**Verify:** All flows work without errors

---

## PHASE 1 COMPLETE CHECKLIST

- [ ] Project builds without errors
- [ ] All routes accessible and render
- [ ] PokemonContext preloads and self-heals
- [ ] MyPokemonContext reads/writes LocalStorage
- [ ] Catch logic works (50% RNG, 5 attempt limit)
- [ ] Nickname input saves correctly
- [ ] FREE pokemon removes from collection
- [ ] No console errors
- [ ] Navigation works between all pages

**At this point:** App is fully functional but looks like a 1990s website. That's perfect.

---

## PHASE 2: UI & POLISH

**Goal:** Transform the working app into a beautiful, polished experience.

### P2.1 — Design System Setup

**`tailwind.config.js`**
```javascript
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pokemon: {
          red: '#FF0000',
          yellow: '#FFCB05',
          blue: '#3B4CCA',
        },
        type: {
          fire: '#F08030',
          water: '#6890F0',
          grass: '#78C850',
          electric: '#F8D030',
          // ... all types
        }
      },
      animation: {
        float: 'float 2s ease-in-out infinite',
        spin-pokeball: 'spin 1s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    }
  }
}
```

---

### P2.2 — Component Styling

**Create styled components:**

**`src/components/pokemon/PokemonCard.jsx`**
- Tailwind card with shadow, hover effects
- Official artwork sprite
- Type badges with color coding
- Variants: `home` | `myPokemon`

**`src/components/pokemon/PokemonDetail.jsx`**
- Large sprite at top
- Type badges
- Stats bars with gradients
- Variants: `home` | `myPokemon`

**`src/components/ui/LoadingPokeball.jsx`**
- Spinning pokeball animation
- CSS `@keyframes` only (no library)

**`src/components/ui/Toast.jsx`**
- Success notification
- Auto-dismiss after 3s
- Slide in/out animation

---

### P2.3 — Page Styling

**Landing Page:**
- Centered layout
- Pikachu sprite (large)
- Animated "Click to Continue" button
- Footer credit text

**Home Page:**
- Grid layout (2 cols mobile, 3+ desktop)
- Search bar at top (if time allows)
- Smooth card hover effects

**Catch Page:**
- Battle scene background (grass texture)
- Large pokemon sprite with float animation
- Dramatic banner text styling
- Button styling with hover states

**Detail Page:**
- Hero section with large sprite
- Stats section with progress bars
- Type badges
- FREE button (danger red, confirm modal)

**My Pokemon Page:**
- Grid layout like Home
- "X/151 caught" counter badge
- Empty state: "No Pokemon yet. Go catch some!"

---

### P2.4 — Animations & Transitions

**CSS Animations:**
```css
/* Pokeball spinner */
@keyframes spin-pokeball {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Sprite float */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* Card entrance */
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

**Route transitions:**
- Fade between pages (optional, if time allows)

---

### P2.5 — Dark Mode

**Implementation:**
1. ThemeContext toggles `dark` class on `<html>`
2. All colors use Tailwind `dark:` variants
3. Toggle button in TopBar (sun/moon icons)
4. Persist to LocalStorage

**Test:** Toggle works, persists across reload

---

### P2.6 — Responsive Design

**Breakpoints:**
- Mobile-first: 375px base
- Tablet: 768px
- Desktop: 1024px+

**Test viewports:**
- iPhone SE (375px)
- iPad (768px)
- Desktop (1440px)

**Adjustments:**
- Grid columns scale
- Font sizes scale
- Padding/margins scale
- BottomNav only on mobile (<768px), show top nav on desktop

---

### P2.7 — Accessibility

**Checklist:**
- [ ] All images have `alt` text
- [ ] Buttons have `aria-label` if icon-only
- [ ] Semantic HTML (`<main>`, `<nav>`, `<article>`)
- [ ] Focus states visible on all interactive elements
- [ ] Color contrast meets WCAG AA (use browser tools)
- [ ] Keyboard navigation works (Tab, Enter, ESC)

---

### P2.8 — Loading & Error States

**Loading states:**
- Skeleton loaders for cards (optional)
- Pokeball spinner for pages
- Disabled buttons during async operations

**Error states:**
- API fetch fails → show retry button
- No results → empty state message
- Image fails to load → placeholder sprite

---

### P2.9 — Polish & Micro-interactions

**Nice touches:**
- Toast on successful catch
- Shake animation on failed catch
- Card scale on hover
- Button ripple effect
- Type badge hover tooltips
- Stats bars animate on mount
- Smooth scroll to top on route change

---

### P2.10 — Performance Optimization

**Checklist:**
- [ ] Images lazy loaded: `<img loading="lazy" />`
- [ ] React.lazy + Suspense for page components
- [ ] Memoize expensive computations (`useMemo`)
- [ ] Debounce search input (if implemented)
- [ ] Optimize re-renders (React DevTools Profiler)

---

### P2.11 — Lighthouse Audit

**Run audit:**
```bash
npm run build
npm run preview
# Open Chrome DevTools → Lighthouse → Run audit
```

**Target scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

**Fix issues one by one**

---

### P2.12 — Final Testing

**Test matrix:**
| Scenario | Mobile | Desktop | Dark Mode |
|----------|--------|---------|-----------|
| Fresh load → catch flow | ✅ | ✅ | ✅ |
| Direct URL reload | ✅ | ✅ | ✅ |
| LocalStorage persistence | ✅ | ✅ | ✅ |
| All animations smooth | ✅ | ✅ | ✅ |
| No console errors | ✅ | ✅ | ✅ |

---

### P2.13 — Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Test deployed URL
# - All routes work
# - No 404 on reload
# - Images load
# - Performance is good
```

---

## PHASE 2 COMPLETE CHECKLIST

- [ ] All components styled with Tailwind
- [ ] Dark mode works and persists
- [ ] Responsive on all viewport sizes
- [ ] All animations implemented (CSS only)
- [ ] Loading states polished
- [ ] Empty states designed
- [ ] Error states handled
- [ ] Accessibility checklist complete
- [ ] Lighthouse scores meet targets
- [ ] Deployed to Vercel and tested

---

## Quick Reference: When to Switch Phases

**Stay in Phase 1 if:**
- Logic doesn't work yet
- State management is buggy
- Routes break on reload
- LocalStorage isn't persisting
- Catch/release flows fail

**Move to Phase 2 when:**
- ✅ All business logic works
- ✅ All routes navigate correctly
- ✅ Data persists across reloads
- ✅ No console errors
- ✅ You can catch, nickname, and free pokemon successfully

**Don't mix phases.** Ugly but working > pretty but broken.

---

## Estimated Timeline

**Phase 1:** 4-6 hours (focused coding)
**Phase 2:** 3-5 hours (design + polish)

**Total:** ~8-10 hours for a polished MVP

---

## Next Step

Ready to start Phase 1? Run:

```bash
npm create vite@latest . -- --template react
```

Then follow P1.1 → P1.8 in sequence. Don't skip ahead.
