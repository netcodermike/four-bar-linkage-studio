# Four-Bar Linkage Studio

Drag a crank through a four-bar linkage and inspect both assembly modes and unreachable positions.

[Open the browser app](https://surfingcoder.com/apps/four-bar-linkage-studio/)

![Running app](docs/demo.webp)

The moving joint lies at the intersection of two circles centered at the crank tip and fixed rocker pivot. An assembly mode selects one of these intersections. One intersection means a toggle. A position with no intersection cannot close.

[Model reference](https://ingmec.ual.es/tmm/L02_05_example1.html)

Enable **Show rocker joint path** to trace the selected assembly through a crank revolution. Gaps in the dashed path indicate crank angles where the moving links cannot assemble.

## Run and verify

From this directory, start the static server with `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/).
Run `node --test` with Node.js 22 or later to check the numerical model.
