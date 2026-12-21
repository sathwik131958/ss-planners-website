# Images

Drop files here using these exact names, then rebuild (`npm run build`) and redeploy.
Anything missing shows a "Sample image" placeholder.

| Where it shows | File |
| --- | --- |
| Home page banner | `hero.jpg` |
| Project photos | `projects/<slug>/01.jpg` … `10.jpg` |
| House plans | `plans/<id>.jpg` |
| Team | `team/<name>.jpg` |
| Daily update | `daily/<date>-1.jpg`, `daily/<date>-2.jpg` |

- **Project slugs:** `parkal-2bhk`, `hanumakonda-duplex`, `warangal-g2`, `village-1bhk`
  (from `data/projects.json`). Photos are numbered by stage: 01–02 foundation, 03–04 columns and
  slab, 05–06 brickwork, 07–08 plastering and services, 09–10 finishing. Photo 10 is the card cover.
- **Plan ids:** `plan-01` … `plan-12` (`data/plans.json`)
- **Team names:** `nagaraju`, `supervisor`, `masons`, `electrician`, `plumber`, `carpenter-painter`
  (`data/team.json`)
- **Daily update dates:** as in `data/dailyUpdate.json`, e.g. `2026-12-18-1.jpg`

Images are served as they are (the static export does not resize them), so shrink them first:
about 1600 px wide for `hero.jpg`, 1000 px for the rest, JPEG quality around 75, ideally under 200 KB.
Use your own photos, or images you have the right to use. File names are case-sensitive: `.jpg`, not `.JPG`.
