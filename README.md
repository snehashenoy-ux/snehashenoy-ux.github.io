# snehashenoy-ux.github.io

Portfolio for **100 Days of AI × Architecture**: one AI tool for architects a day, built in public.
Plain HTML, CSS and JS, hosted on GitHub Pages. Day 07 of the challenge.

## Add a new day

1. Put a 4:5 preview in `media/`: `dNN.jpg` (720×900), plus `dNN.mp4` for a video
2. Add one object to `PROJECTS` in `main.js` and bump `SITE.today`
3. Push. GitHub Pages redeploys in about a minute.

Making a preview clip from a longer video:

```bash
ffmpeg -ss 0 -t 8 -i in.mp4 -an -vf "scale=720:900:force_original_aspect_ratio=increase,crop=720:900,fps=24,format=yuv420p" -c:v libx264 -crf 28 -movflags +faststart media/dNN.mp4
```

## Design

"Blueprint brutal": one ink on one paper (ice blue on navy, or inverted with the *Print* button), heavy 2px grid,
Archivo Black for display, IBM Plex Sans for reading, VT323 only for the status panel.
Videos play only while on screen and never under `prefers-reduced-motion`.
