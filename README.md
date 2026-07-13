# Exzol portfolio

A dependency-free static portfolio for a Roblox systems engineer. The site is designed for GitHub Pages and keeps content, presentation, and behavior in three small files:

- `index.html` — content, semantics, metadata, and structured data
- `styles.css` — responsive visual system, accessibility states, and print styling
- `script.js` — current year and progressive active-section navigation

## Local preview

From this directory:

```sh
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/`.

## Publishing

GitHub Pages serves the `main` branch at `https://exzol.github.io/`. Update public contact links in `index.html` before publishing if a direct email, Discord, or Roblox profile should be the primary call to action.
