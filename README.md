# Fablet

A simple movie and TV show guessing game built with HTML, CSS, and vanilla JavaScript. Each round fetches a frame from the `frames/` folder with a unique ID, matches your answer using that ID, and follows up with a short series of trivia questions.

## How to Play

- **Option 1 (Local server — recommended):** Run any static server in this folder (for example, VS Code Live Server or `python -m http.server`) and open the URL in your browser. In this mode, `app.js` fetches `frames/frames.json` directly.
- **Option 2 (Double-click):** Open `index.html` directly in your browser. If `fetch()` is blocked on `file://`, the app automatically falls back to `frames/frames.js`.

## Project Structure

```text
Fablet/
├── index.html          # Game screens (start, frame guess, trivia, results)
├── style.css           # Clean responsive cinema-style UI
├── app.js              # Game logic and unique-ID answer matching
├── frames/
│   ├── FRM-001.jpg     # Frame images named by unique ID
│   ├── FRM-002.jpg
│   ├── FRM-003.jpg
│   ├── FRM-004.jpg
│   ├── FRM-005.jpg
│   ├── frames.json     # Frame metadata + answers keyed by unique ID
│   └── frames.js       # Local fallback copy for file:// usage
└── README.md
```

## Adding Your Own Frames

1. Put the image inside `frames/` with a unique ID filename (e.g., `FRM-006.jpg`).
2. Add a frame entry to `"frames"` in `frames/frames.json` using that same `id`.
3. Add a matching entry under `"answers"` keyed by that exact `id`, including the title, year, accepted aliases, and follow-up trivia questions.
4. Keep `frames/frames.js` updated if you plan to open `index.html` directly without a local server.
