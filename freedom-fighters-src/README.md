# Freedom Fighters Upcoming Events — source

Live app: https://khatri-santosh.github.io/freedom-fighters/
The published app is in `../freedom-fighters/`. This folder is what it is built from.

| File | What it is |
|---|---|
| `state.json` | All content — promotion, weekly sessions (EW/FNH/NBH), events, flyers, resource links |
| `src.html` | App layout, styles and code |
| `build.py` | Builds `../freedom-fighters/` from `src.html` + `state.json` |
| `ics.py` | Calendar reminder files (45 min before events, 7 am Kianniny alert) |
| `manifest.webmanifest`, `sw.js`, icons, `share.jpg` | Install-as-app and link preview |

## Rebuild
```
cd freedom-fighters-src
pip install pillow
python3 build.py
```

## Make a copy for another team
1. Copy this folder and `../freedom-fighters/` to new names (e.g. `team2-src`, `team2`).
2. In the new `build.py`, change `U` to `https://khatri-santosh.github.io/team2/` and the output folder name.
3. Edit `state.json`, run `python3 build.py`, commit and push.
