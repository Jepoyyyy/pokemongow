# Revert Plan — LCP Optimization

## To revert ALL changes:
```bash
git checkout main
git branch -D perf/lcp-optimization
```

## To revert specific commits (after merging to main):
```bash
git log --oneline perf/lcp-optimization
git revert <commit-hash> -n
```

## Per-commit revert:

| Commit | Revert command | Files restored |
|--------|---------------|----------------|
| Route loader | `git revert <hash1>` | home.tsx, PokemonContext.tsx |
| Preload links | `git revert <hash2>` | home.tsx |
| fetchpriority | `git revert <hash3>` | PokemonCard.tsx, home.tsx |
| WebP picture | `git revert <hash4>` | PokemonCard.tsx, spriteUrl.ts |
| Font preload | `git revert <hash5>` | root.tsx |
