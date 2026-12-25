# Robotics Show & Games — expo screen

A full-screen, self-running display for a 16:9 Android screen. English and Tamil
swap automatically on every line. Works with no internet once the files are on
the device.

## Run it on the Android screen

1. Copy this whole folder to the device.
2. Open `index.html` in Chrome.
3. Tap once — that goes fullscreen and also satisfies Android's autoplay rule.

The page asks Android to keep the screen awake while it is open.

## Host it live for testing (GitHub Pages)

Works fine — the video is 42 MB, well under GitHub's 100 MB per-file limit.

```bash
cd this-folder
git init
git add .
git commit -m "Expo screen"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save.**
A minute later the site is live at:

`https://<your-username>.github.io/<repo-name>/`

The repo must be public, unless you have GitHub Pro. Open that URL in Chrome on
the Android screen and tap once for fullscreen.

## What to edit

| What | Where |
|---|---|
| Token prices | slide 6 in `index.html`, marked with a comment |
| Stall number and timings | bottom bar, marked `STALL` |
| Any wording, English or Tamil | search for `<span class="en">` and `<span class="ta">` |
| How long each slide stays | `SLIDE_MS` near the bottom of the page script |
| How fast English/Tamil swap | `LANG_MS`, same place |
| How dark the video is | `--video-dim` at the top of the styles (0 = raw video, 1 = black) |
| Video softening | `--video-blur`, same place — set to `0` for a perfectly sharp video |

## Photos

Drop your own photos into `images/` using these exact names:

`r1.jpg` · `g1.jpg` · `zeno.jpg` · `robodog.jpg` · `racing-simulator.jpg`
`drift.jpg` · `rc-car.jpg` · `planetarium.jpg` · `photo-booth.jpg`

`.png`, `.jpeg` and `.webp` work too. Landscape shots look best. Any photo you
don't add is skipped and that card shows the name only.

## Video

`videos/1.mp4` is the background. Add `2.mp4`, `3.mp4` and so on (up to 12) and
the page cycles through them, one per slide. Use 16:9 clips so nothing is
cropped. `.webm` and `.mov` also work.
