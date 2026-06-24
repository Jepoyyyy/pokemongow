# Tomorrow's Tasks - Pokemon App

**Priority: Fix Critical Issues**

---

## 🔴 TASK 1: Fix Theme Toggle (MOST IMPORTANT)

**Problem:** Theme toggle button exists but clicking it has no visual effect. Dark mode isn't applying.

**Root Cause Analysis:**
- ThemeContext is applying `dark` class to `<html>` element
- Tailwind v4 dark mode configuration might be incorrect
- Current config: `@variant dark (.dark *);` might be wrong syntax
- Dark variants exist in code but aren't being applied

**Solution Plan:**
1. **Check Tailwind v4 dark mode docs** for correct configuration
2. **Debug in browser:**
   - Verify `dark` class is being added to `<html>` element
   - Check if dark: styles are being generated in CSS
   - Inspect element to see if styles exist but aren't applying
3. **Fix app.css configuration:**
   - Remove/fix `@variant dark (.dark *);` if incorrect
   - May need different Tailwind v4 dark mode setup
   - Ensure dark: variants are generated
4. **Test all dark mode styles:**
   - Background colors
   - Text colors
   - Border colors
   - Button states
   - Modal backgrounds
5. **Verify persistence:**
   - Test localStorage saving
   - Test page reload maintains theme
   - Test system preference detection

**Files to modify:**
- `app/app.css` - Fix dark mode configuration
- `app/context/ThemeContext.tsx` - Verify logic (might be fine)
- Test in browser DevTools

**Acceptance Criteria:**
- ✅ Clicking theme toggle visibly changes app appearance
- ✅ Light mode: white/light backgrounds, dark text
- ✅ Dark mode: dark backgrounds, light text
- ✅ All components respond to theme change
- ✅ Theme persists across page reloads
- ✅ No console errors

---

## 🟡 TASK 2: Add Pagination (10 per page)

**Problem:** Home page shows all 151 pokemon at once. Need pagination with 10 items per page.

**Implementation Plan:**
1. **Add pagination state to home.tsx:**
   ```typescript
   const [currentPage, setCurrentPage] = useState(1);
   const itemsPerPage = 10;
   const totalPages = Math.ceil(pokemonList.length / itemsPerPage);
   
   // Calculate slice indices
   const startIndex = (currentPage - 1) * itemsPerPage;
   const endIndex = startIndex + itemsPerPage;
   const currentPokemon = pokemonList.slice(startIndex, endIndex);
   ```

2. **Add pagination UI:**
   - Previous/Next buttons
   - Current page indicator (e.g., "1 / 16")
   - Disable Previous on page 1
   - Disable Next on last page

3. **Scroll to top on page change:**
   ```typescript
   useEffect(() => {
     window.scrollTo({ top: 0, behavior: 'smooth' });
   }, [currentPage]);
   ```

4. **Style for mobile:**
   - Large touch-friendly buttons
   - Clear page indicator
   - Fixed position or at top AND bottom

**Files to modify:**
- `app/routes/home.tsx` - Add pagination logic and UI

**UI Design (Mobile-first):**
```
┌─────────────────────────┐
│ All Pokemon             │
│ Page 1 of 16            │
├─────────────────────────┤
│ [Grid of 10 cards]      │
├─────────────────────────┤
│  [<- Prev]  [Next ->]   │
└─────────────────────────┘
```

**Acceptance Criteria:**
- ✅ Shows 10 pokemon per page
- ✅ Previous/Next buttons work correctly
- ✅ Page indicator shows current/total pages
- ✅ Scrolls to top on page change
- ✅ First page disables Previous
- ✅ Last page disables Next
- ✅ Maintains performance (no lag)

---

## 🟢 TASK 3: Add Background Images to All Sprites

**Problem:** Only catch page has environment background (green grass). Need consistent backgrounds throughout app.

**Requirements:**
- 2D environment background images for pokemon sprites
- Apply to ALL pages: home, detail, my-pokemon, catch
- Consistent visual style across app

**Implementation Plan:**

### Option 1: Card Backgrounds (Simpler)
Add background to PokemonCard component:
```tsx
<div className="relative">
  {/* Background layer */}
  <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-green-100 dark:from-blue-900/30 dark:to-green-900/30 rounded-lg" />
  
  {/* Pokemon sprite on top */}
  <img src={sprite} className="relative z-10" />
</div>
```

### Option 2: Scene-based Backgrounds (More Complex)
Different backgrounds based on pokemon type:
- Water type: Blue water/ocean background
- Fire type: Orange/red lava/flame background
- Grass type: Green forest/grass background
- Electric type: Yellow lightning background
- Default: Sky/clouds background

**Files to modify:**
- `app/components/pokemon/PokemonCard.tsx` - Add background layer
- `app/components/pokemon/PokemonDetail.tsx` - Add background to detail view
- `app/routes/catch.tsx` - Keep existing grass background (already done)
- `app/app.css` - Add background gradient styles (if needed)

**Design Considerations:**
- Keep backgrounds subtle so sprite is still focus
- Ensure sprite has good contrast on background
- Match catch page style (gradient approach)
- Works in both light and dark mode

**Acceptance Criteria:**
- ✅ All pokemon sprites have background environments
- ✅ Backgrounds are consistent across all pages
- ✅ Sprites remain clearly visible
- ✅ Works in light and dark mode
- ✅ Matches catch page aesthetic

---

## 📋 Task Priority Order

**Tomorrow's Execution Order:**
1. **🔴 FIX THEME TOGGLE FIRST** (30-60 min)
   - Debug and fix dark mode
   - Test thoroughly
   - Must work before continuing

2. **🟡 ADD PAGINATION** (45-60 min)
   - Implement pagination logic
   - Add UI controls
   - Test navigation

3. **🟢 ADD BACKGROUNDS** (30-45 min)
   - Add background layers to sprites
   - Test across all pages
   - Ensure consistency

**Estimated Total Time:** 2-3 hours

---

## 🧪 Final Testing Checklist

After completing all tasks:
- [ ] Theme toggle works and persists
- [ ] Pagination shows 10 items per page
- [ ] All sprites have backgrounds
- [ ] App works smoothly on mobile
- [ ] No console errors
- [ ] Build succeeds
- [ ] All animations still work
- [ ] No performance degradation

---

## 📝 Notes

- **Theme toggle is CRITICAL** - Fix this first before other tasks
- Pagination improves UX for large lists
- Backgrounds enhance visual consistency
- All changes must maintain mobile-first design
- Keep code simple and maintainable

**Current Status (End of Day):**
- ✅ Phase 1 (Logic) complete
- ✅ Phase 2.1-2.11 complete
- ✅ Animated sprites implemented
- ❌ Theme toggle not working (tomorrow's #1 priority)
- ⏳ Pagination needed
- ⏳ Background images needed
