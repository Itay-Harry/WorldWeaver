# WorldWeaver

WorldWeaver is a dependency-free browser game. Describe a setting to generate an illustrated world, then use ordinary sentences to add places, residents, routes, and rules. Advance the day to see small setting-specific events and Worldfolk conversations.

## Run locally

Open `index.html` in a modern browser, or serve this folder over HTTP:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. Worlds are saved in that browser's local storage; there is no account, API key, or network service required.

## Controls

- Generate a world from a sentence or select an example to edit before generating.
- Use the change box for additions, removals, objects, character preferences/routines, sky colors, and routes between named places.
- Select places or Worldfolk in the tabs to focus the globe and open their details.
- Drag to rotate; use the zoom buttons or scroll/pinch gesture to zoom. Reset View restores the globe.
- Advance one day to create setting-specific events and move residents. Pause prevents advancing time.
- Save World writes progress to this browser. New World and Reset Saved World ask for confirmation.

## Earth texture credit

The globe uses the locally bundled `assets/earth-blue-marble.png`, a 2048 × 1024 equirectangular Blue Marble image from [NASA Goddard Space Flight Center Scientific Visualization Studio (SVS 2915)](https://svs.gsfc.nasa.gov/2915). NASA's listed credit is: “NASA/Goddard Space Flight Center Scientific Visualization Studio. The Blue Marble Next Generation data is courtesy of Reto Stockli (NASA/GSFC) and NASA's Earth Observatory.” NASA imagery is generally not subject to U.S. copyright; NASA should be acknowledged and its use must not imply endorsement. See [NASA media usage guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/).

The texture is rendered onto a sphere in the existing 2D canvas, with longitude/latitude mapping, interactive rotation and zoom, local markers, and an approximate UTC-based day/night terminator. This avoids a WebGL dependency and keeps the map available offline.

The offline place matcher includes a curated set of major cities and continent names. Unknown place names are treated as fictional and labeled as such rather than being geocoded. The Blue Marble surface data is a 2001/2002 composite, and the day/night shading is an approximate solar model rather than a live satellite view. 


More coming soon...
