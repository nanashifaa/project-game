# CATHEIA × ASHLEY — A Little Story About Us

A playable 2D pastel anime visual novel made as a virtual friendship gift.

## How to Play
Double-click `index.html` in any modern browser — no build step or server required! (Or serve locally with `npx serve .` / `python -m http.server 8080`.)

## Character Mapping (Corrected)
- **Ashley** (Left · Blue shirt · Dark wavy hair with clips · Round glasses) → `assets/characters/ashley/`
- **Catheia** (Right · White shirt · Warm brown wavy hair · No glasses) → `assets/characters/catheia/`

## Easy Asset Replacement
Replace any image file below using the same filename — zero code changes required:
- **Special Chapter 05 CG:** drop your final illustration at `assets/illustrations/catheia-ashley-cg.png` (until added, the game shows the dreamy sakura-pavilion placeholder scene).
- **Playlist Cover (Ch. 04):** replace `assets/illustrations/playlist-cover.svg` (or update the `src` in `index.html`).
- **Character Full-Body Sprites:** `assets/characters/{ashley,catheia}/full.png`
- **Character Expression Portraits:** `assets/characters/{ashley,catheia}/{neutral,happy,laughing,surprised,annoyed,blushing,crying}.png`
- **Dialogue & Story Script:** edit `js/story.js`
- **Quiz Questions & Results:** edit `js/quiz.js`
