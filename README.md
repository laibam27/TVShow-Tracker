# Watchbook

A simple TV show and episode tracker inspired by the clean, no-AI feel of Letterboxd — just your shows, episode progress, ratings, and watch diary.

Built with plain HTML, CSS, and JavaScript. Uses the free [TVMaze API](https://www.tvmaze.com/api) (no API key needed) for show search, posters, seasons, and episodes. Everything you track stays in `localStorage`.

## What's in here
- Search TVMaze and add shows (or add a show manually if you're offline)
- Poster grid with status filters (`Watching`, `Plan to watch`, `Completed`, `On hold`) and sorting
- Episode checklists by season, `+ Next episode` button, and whole-season toggle
- Half-star ratings (`0.5`–`5.0`) and personal diary notes
- Watch diary log and basic stats (pure counts from your own list)

## Running it
Open `index.html` in your browser, or run a local server:

```bash
python3 -m http.server 8000
```
