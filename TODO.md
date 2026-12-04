# WorldWeaver — Reviewed Project TODO

> This roadmap is based on a static review of the repository on December 4, 2026. It describes the code and files that are currently present; it is not a claim that the app has been run or tested in a browser.

## Project review: what is in the repository now

WorldWeaver is currently a dependency-free, single-page browser app. It uses `index.html`, `styles.css`, and a large `app.js`, plus a locally bundled NASA Blue Marble image. The repository does not currently include a package manifest, a Three.js setup, or the selected Kenney model packs.

The app already has a working 2D canvas globe with pointer/touch interaction, a locally bundled Earth texture, map markers, place lists, routes, day/night shading, and zoom/rotation controls. The globe is not a Three.js scene and it does not zoom into a 3D village.

World creation is currently deterministic, rule-based JavaScript. It recognizes several built-in themes and curated real-world place names, then builds structured world data and seeded example layouts. The prompt box does not call an AI service. The sentence-change box supports a limited set of recognized actions; it cannot understand every sentence or turn any arbitrary noun into a custom 3D model.

The app also has world places, residents, objects, rules, routes, events, dialogue snippets, day advancement, pause, undo for changes, and local browser saving. Resident movement, events, and conversations are simple simulated behavior. Saved-world loading fills defaults for several missing data fields.

The current page uses a crowded three-column desktop layout and stacks content on smaller screens. The repository has a written low-poly art direction and an asset credit record, but that document says the model packs have not been downloaded or added. There is no `package.json`; the README currently describes the app as dependency-free and documents the canvas globe.

### Confirmed working foundations

These are present in the reviewed source. Keep them working while adding new capabilities.

- [x] Generate a starter world from a sentence with deterministic, rule-based JavaScript.
- [x] Create example themes including default, candy, ocean, forest, space, sky, and fantasy worlds.
- [x] Give a prompt-based world a repeatable seed so its current generated details can be reproduced.
- [x] Match a curated list of major cities and continents for Earth-map prompts.
- [x] Render the locally bundled NASA Blue Marble texture on an interactive 2D canvas globe.
- [x] Rotate and zoom the globe with pointer input, wheel/pinch gestures, and visible controls.
- [x] Draw locations, objects, events, and travel, trade, or message connections on the globe.
- [x] Browse places, residents, rules, and events in separate tabs.
- [x] Create and edit structured details such as places, residents, objects, and routes through supported sentence patterns.
- [x] Advance and pause the simulated day; add generated event text and update resident activity.
- [x] Show short simulated conversations when the world has enough residents.
- [x] Save and load the current world in this browser's local storage, with a visible save status.
- [x] Provide basic undo for recent sentence-based world changes.
- [x] Confirm before replacing or clearing a saved world.
- [x] Include responsive CSS layouts and reduced-motion styling.
- [x] Document the current run instructions, controls, offline behavior, and Earth-texture source in the README.
- [x] Record a low-poly storybook visual direction and proposed Kenney asset credits in `docs/asset-credits.md`.

### Review gaps to fix in the plan

- [ ] The central visual goal is not built yet: there is no real 3D Earth, no 3D local scene, and no Earth-to-world transition.
- [ ] Prompt-based world creation currently selects from code-defined patterns and examples; it does not create unlimited content from natural language.
- [ ] A fresh install currently falls back to a prefilled sample town; change the starting state to a truly empty Earth with no modeled life or structures.
- [ ] The existing Earth map shows world markers, but those markers are not a detailed explorable landscape.
- [ ] The planned Kenney packs are documented but absent from the repository; the asset credit document says archive inspection is still pending.
- [ ] The current source is concentrated in one large `app.js`; new 3D rendering should not make it harder to maintain.
- [ ] The current three-column layout gives the globe a constrained area and spreads attention across many small cards.
- [ ] Saved data, rendering, phone controls, and performance have not been runtime-verified as part of this review.

## Product target

WorldWeaver starts with an **empty Earth**: the planet is there, but there are no people, animals, plants, buildings, towns, or other life and structures in the simulation. The player grows it slowly, one request or action at a time.

The world's **DNA** is its living, saved blueprint: it records exactly what the player has added, the details of each thing, and the rules connecting those things. Each instruction should add or change only what the player asked for. If the player never adds humans, the world has no humans. Do not fill in a default town, animals, plants, or civilization just because they are common on Earth.

The player might add an ocean, then a kind of plant, then an animal, then people, and later a settlement. Keep every accepted addition in the world. As the player advances time, the simulation can slowly develop populations and relationships from the life and conditions that were actually introduced. New details should follow the world's DNA and have understandable causes.

The world should feel connected: climate can affect a plant only if climate and plants exist; plants can support animals only if the player introduced them and the world rules allow it; resources can influence settlements only after people and settlements have been added. Do not create missing links by silently inventing new kinds of life or civilization.

The first reference village is only a **visual quality benchmark** for models, lighting, camera, and controls. It must not appear in a fresh world or become a fixed village copied into every world.

**Important design rule:** add details incrementally and keep them persistent. Use reusable systems, models, scene pieces, and chunks to represent what the player has created. Do not create every terrain tile or prop one by one with AI. Show a clear fallback when a requested feature is not supported.

## Recommended build order

1. Protect the current browser game and its saved-world format; define the empty-Earth start state and the rule that player instructions change the world incrementally.
2. Improve the main screen layout and agree on a 3D visual reference.
3. Add a Three.js renderer alongside the existing canvas, then move the Earth view into 3D.
4. Build one small, polished local scene and a clear Earth-to-scene journey.
5. Build a cumulative World DNA and incremental change system, then render only what has been added using reusable assets.
6. Improve resident behavior and progression after the scene experience works.
7. Check accessibility, mobile behavior, performance, saved-world compatibility, and documentation.

## Phase 1 — Protect the working app and plan the new foundation

- [ ] Write down the current saved-world fields and a sample saved-world JSON before changing the schema.
- [ ] Keep a copy or tagged checkpoint of the current working browser version before large renderer changes.
- [ ] Decide how a saved world will identify its selected Earth location and local 3D scene.
- [ ] Define stable identifiers for places, residents, objects, events, and scene assets.
- [ ] Add a version field to saved-world data before making migrations.
- [ ] Add a migration function that can load existing saves that do not have a version field.
- [ ] Keep defaults for missing arrays and fields when loading older saves.
- [ ] Make malformed or incomplete saved data recover safely with a helpful message.
- [ ] Separate world data from rendering code so canvas and Three.js views can use the same world.
- [ ] Split the large app script into focused modules when the project setup is ready.
- [ ] Keep the app's first run simple; explain whether a local web server is needed after adding 3D assets.
- [ ] Decide whether Three.js will be installed as a package or loaded another reliable way, and document the choice.
- [ ] Add only the project setup needed for the chosen 3D engine; update the README run steps at the same time.
- [ ] Keep startup errors visible and understandable if the 3D engine or a model fails to load.

**Phase 1 is done when:** the current world data is documented, existing saves have a migration plan, and there is a clear place to add a 3D renderer without breaking current world behavior.

## Phase 2 — Redesign the screen around the world

- [ ] Make the globe or local scene the largest and clearest part of the desktop page.
- [ ] Replace the permanent three-column arrangement with one main scene and optional side panels.
- [ ] Put world creation in an easy-to-open panel that can be hidden after generating a world.
- [ ] Put selected place, object, or resident details in a separate panel.
- [ ] Keep the selected detail panel closable so it does not cover the scene.
- [ ] Make day, pause, and recent events controls compact and easy to find.
- [ ] Remove the always-visible map legend when its information can be shown on demand.
- [ ] Make the main action obvious for a first-time player.
- [ ] Add a small starter world that demonstrates what the app can currently do.
- [ ] Use clear labels for Earth view, local scene, return to Earth, and selected location.
- [ ] Make controls large enough to use on a phone or tablet.
- [ ] On phones, keep the scene visible and show tools as drawers or slide-up panels.
- [ ] Check the layout at narrow phone width, typical phone width, tablet width, and desktop width.
- [ ] Keep text readable over the scene, including selected labels and tooltips.
- [ ] Avoid decorative UI that competes with the world or hides important controls.
- [ ] Support keyboard focus and visible focus styles for every interactive control.
- [ ] Respect reduced-motion settings when animating panels or camera transitions.

**Phase 2 is done when:** the scene is the visual focus on desktop and phone, important tools can be opened and closed, and the first useful action is clear.

## Phase 3 — Add a real 3D Earth and map navigation

- [ ] Create a Three.js renderer and a real sphere for Earth; rotating the current 2D canvas alone does not complete this task.
- [ ] Reuse the bundled NASA Earth texture on the sphere and keep its credit visible in the project documentation.
- [ ] Add a subtle atmosphere and restrained lighting that keep the continents easy to see.
- [ ] Keep location markers readable at different zoom levels.
- [ ] Add a clear selected-location highlight and show its name.
- [ ] Keep the current curated offline place matcher working while the renderer changes.
- [ ] Make it clear when a place name is fictional or was not matched to a real location.
- [ ] Add a camera reset button that returns to the full Earth view.
- [ ] Support mouse drag and touch drag to rotate Earth.
- [ ] Support mouse wheel and touch pinch to zoom.
- [ ] Prevent camera controls from fighting with buttons, panels, or text fields.
- [ ] Allow a location to be selected from either the Earth marker or the place list.
- [ ] Keep selection in sync between the Earth, place list, and detail panel.
- [ ] Keep Earth rotation smooth without making selection difficult.
- [ ] Provide a pause-rotation control.
- [ ] Check that the Earth sphere, markers, and labels resize correctly when the browser window changes.
- [ ] Keep a useful fallback or error state if WebGL is unavailable.
- [ ] Do not describe the Earth as live satellite imagery; the bundled surface is a Blue Marble composite.

**Phase 3 is done when:** Earth is a navigable 3D globe, users can select a location with mouse or touch, and they can reliably return to the whole-Earth view.

## Phase 4 — Create the first polished local 3D scene

### Specific visual design instructions

Use these requirements when creating the 3D design. The visual style and the empty-Earth rules are part of the feature, not optional decoration.

#### Overall look

- [ ] Use the documented colorful, low-poly storybook direction consistently across Earth, terrain, models, people, animals, lighting, and interface accents.
- [ ] Prefer clear, recognizable silhouettes, friendly proportions, clean geometry, and carefully chosen materials over tiny surface details that disappear at normal camera distance.
- [ ] Use a coordinated palette: deep blue space, clear blue oceans, natural land colors, and controlled accent colors for selected items and UI.
- [ ] Keep each added region's colors distinct enough to understand its terrain or biome, while keeping one shared art direction across the whole planet.
- [ ] Do not mix realistic scanned models with low-poly models in the same scene unless they are deliberately restyled to match.
- [ ] Do not leave primitive cubes, blank spheres, dots, or emoji as the final visual for a requested building, animal, person, plant, or landmark.
- [ ] Use simple 3D placeholders only while blocking out a scene, then replace them with designed models before calling the graphics finished.

#### Empty Earth and incremental additions

- [ ] Make the first view a beautiful, clearly empty Earth: show the planet's land and oceans, atmosphere, and space, but no surface life, people, buildings, roads, or towns.
- [ ] Make the empty state feel intentional, not unfinished: use a clean orbital camera, a thin atmospheric rim, subtle star field, and gentle lighting without adding surface objects.
- [ ] Keep newly created worlds empty after reload until the player adds details.
- [ ] When the player adds a thing, show that exact thing in the 3D world with a recognizable shape, correct scale, and clear location.
- [ ] Make new additions noticeable with a brief, calm arrival effect or selection glow, then return them to the normal scene style.
- [ ] Keep all accepted items visible in the world or accessible by selecting their mapped location; do not reduce every item to an unlabeled marker.
- [ ] Show an item's name and useful details when selected; keep labels uncluttered when the camera is zoomed out.
- [ ] Never add humans, animals, plants, buildings, or civilizations unless the player explicitly adds them or explicitly enables a saved rule that can create them.
- [ ] Keep changes cumulative: a new instruction adds or edits its target and leaves unrelated parts of the world intact.
- [ ] Make population changes visible one time step at a time; show individual characters for small groups and a readable group view for large populations without losing their saved identities.

#### Terrain, life, and buildings

- [ ] Make terrain visibly three-dimensional with smooth transitions between plains, hills, mountains, shores, and water where those features exist.
- [ ] Make coastlines, rivers, and lakes meet the terrain cleanly; avoid water cutting through land or hovering above it.
- [ ] Make each player-added biome visually recognizable through terrain forms, colors, and matching assets.
- [ ] Add plants only after the player introduces them; vary their height, shape, spacing, and grouping without covering paths or landmarks.
- [ ] Make animals recognizable by body shape, size, markings, and movement; keep them in habitats that exist in the saved world.
- [ ] Make humans recognizable as individual characters with distinct clothing, colors, and silhouettes if and only if the player adds humans.
- [ ] Build houses and landmarks with roofs, doors, windows, entrances, and proportions that read clearly from both overview and close-up views.
- [ ] Place buildings on stable ground, point entrances toward reachable paths, and prevent trees or props from blocking doors.
- [ ] Use paths, bridges, and roads only when the player adds them or asks for a settlement layout.
- [ ] Use model variations so repeated objects do not look like copy-pasted clones.

#### Camera, lighting, and feedback

- [ ] Give Earth view a calm orbital camera with a visible horizon, readable continents, and enough space around the planet for controls and labels.
- [ ] Give local scenes a slightly elevated, angled camera that shows both the ground layout and the height of buildings and terrain.
- [ ] Let the player rotate, pan, and zoom without losing the selected item or becoming stuck inside the scene.
- [ ] Use soft daylight, readable shadows, subtle atmospheric depth, and restrained highlights; avoid harsh black shadows, blown-out colors, excessive glow, or fog that hides objects.
- [ ] Keep the selected item brighter or outlined enough to find, but do not permanently outline every object.
- [ ] Animate only changes that help explain what happened, such as an item appearing or residents walking; keep decorative movement subtle and respect reduced-motion settings.
- [ ] Make every graphic remain clear on a phone-sized screen, not only on a large desktop preview.

#### Visual review gate

- [ ] Review the empty Earth, a newly added single item, a small populated area, and a larger scene as four separate visual states.
- [ ] Capture screenshots at planet view, local overview, and close-up view.
- [ ] Check that every requested item is recognizable, sits at the right scale, and matches the visual guide.
- [ ] Fix floating objects, intersecting models, unreadable labels, mismatched styles, and confusing composition before adding more asset types.
- [ ] Ask for visual review of the screenshots before treating the art direction as finished.

### Concrete 3D build order

Build and review these visible steps one at a time. Do not begin by generating a fully populated village.

1. [ ] **Empty planet:** replace the canvas globe with a true 3D Earth sphere. Show oceans, continents, a thin atmosphere, soft sunlight, and a dark star background. Show no cities, roads, plants, animals, people, or lights on the surface.
2. [ ] **Select a place:** let the player choose a point on Earth. Highlight that point and show its coordinates or place name without inventing a town there.
3. [ ] **Travel to the surface:** move the camera from orbit to a clean, empty ground view at the selected place. Preserve the planet location and do not add scenery during the camera transition.
4. [ ] **Add one landform:** when the player asks for a specific landform, show a placement preview, then create only that landform. Test a mountain, a lake, and a flat plain as separate requests.
5. [ ] **Add one living thing:** when the player asks for a named plant or animal, show one recognizable model in the requested location. Do not turn one tree into a forest or one animal into a herd.
6. [ ] **Add a person or structure:** only after the player explicitly asks, add the requested person, building, or settlement. Keep its appearance and location attached to the saved world data.
7. [ ] **Advance time:** show a small visible population or growth change only when the player has introduced the life and enabled a rule that permits the change.
8. [ ] **Save and reopen:** reload the game and confirm that the exact objects, counts, locations, and camera state remain.
9. [ ] **Expand:** only after these steps look good, add more regions, model types, biomes, and larger populations using the same visual rules.

### Exact look and feel guide

- [ ] Use a stylized, colorful storybook 3D style with clean low-poly shapes, recognizable silhouettes, rounded edges where appropriate, and gentle material detail.
- [ ] Keep the Earth planet view elegant and readable: deep navy space (`#081323`), deep blue ocean (`#174C6B`), muted stone land (`#AFA48A`), and a thin blue-green atmosphere rim (`#77D9D2`).
- [ ] Keep the initial land barren and unlit by cities. Do not add green vegetation colors until the player has added plant life.
- [ ] Use a warm sunlit key light, a soft cool fill light, and subtle contact shadows so forms read clearly without black patches.
- [ ] Keep surfaces mostly matte. Reserve shiny materials for things that should look wet, glassy, or metallic.
- [ ] Use three main levels of detail in each view: large land shapes first, medium objects second, small accents last.
- [ ] Ensure objects have a readable silhouette at the camera distance where they are meant to be seen.
- [ ] Use model variants for repeated objects, with controlled changes to height, rotation, color, and shape.
- [ ] Keep water edges visible with a clear shoreline; use small waves or shimmer only as a restrained visual effect.
- [ ] Give mountains a readable peak and slope shape; give hills broad, gentle forms; keep plains visibly flatter.
- [ ] Use separate visual palettes for later player-added biomes, and record each palette in the art guide before creating its assets.
- [ ] Give plants distinct trunks, crowns, leaves, and growth stages; use the player's selected species rather than a generic tree for every plant.
- [ ] Give animals distinct body proportions, markings, and idle or walking poses; do not use an icon as their final model.
- [ ] Give people clear head, body, clothing, and walking animations; keep their size consistent with doors, paths, and furniture.
- [ ] Give buildings a clear roof shape, walls, windows, door, base, and entrance direction; make special landmarks recognizable from above.
- [ ] Use a small amount of environmental motion—such as slow water movement or a turning windmill—only when that object exists in the world.
- [ ] Avoid default particle clouds, random floating islands, decorative planets, glowing city dots, and other scenery the player did not add.
- [ ] Keep UI panels dark and quiet around the scene, with one clear accent color for the selected item and simple icons instead of a large permanent legend.

### Renderer and model quality rules

- [ ] Keep world data separate from Three.js meshes so a visual model can be replaced without changing the object's identity, history, or population record.
- [ ] Store latitude/longitude for planet locations and local coordinates for objects on the surface.
- [ ] Convert planet coordinates into the same scene position every time so an object does not drift when the camera changes.
- [ ] Use a ground-contact point at the base of each object; keep the model origin and placement anchor documented in the asset catalog.
- [ ] Set the correct color space for texture maps and renderer output; check the actual colors in the browser because incorrect color conversion can make a scene look washed out or too dark.
- [ ] Resize the renderer and camera to match the display area; preserve the correct aspect ratio and cap the drawing resolution on high-density phones if performance drops.
- [ ] Use soft shadow settings and limit shadow-casting lights; verify shadows on mobile before enabling them for every object.
- [ ] Reuse cached geometry and materials. Use instancing for repeated scenery such as grass or many copies of the same tree, while preserving a unique world ID for each player-added item.
- [ ] Use lower-detail versions for distant views and swap to detailed models only when the player zooms closer.
- [ ] Keep animation updates limited to visible objects and stop or reduce background motion when the tab is hidden.
- [ ] Add a no-WebGL fallback that still lets the player inspect the saved world list and details.
- [ ] Record loading time, draw calls, frame rate, model sizes, and tested device whenever a visual change is reviewed.

#### Official implementation references

- [ ] Follow the [Three.js responsive design guide](https://threejs.org/manual/pages/responsive.html) for resizing the canvas and camera; cap internal pixel resolution when high-density displays hurt performance.
- [ ] Follow the [Three.js color management guide](https://threejs.org/manual/pages/color-management.html) so textures and materials appear with the intended colors.
- [ ] Use the [Three.js lighting guide](https://threejs.org/manual/pages/lights.html) and [shadow guide](https://threejs.org/manual/pages/shadows.html) to tune soft, readable lighting without enabling expensive shadows everywhere.
- [ ] Use the [Three.js object optimization guide](https://threejs.org/manual/pages/optimize-lots-of-objects.html) and [InstancedMesh documentation](https://threejs.org/docs/pages/InstancedMesh.html) for repeated scenery while keeping each world object selectable by its saved ID.

### Visual review checklist for every new asset type

- [ ] Check its front, side, top, and in-game camera views.
- [ ] Check it against the ground with the real game light and shadow settings.
- [ ] Check its scale beside a known-size object such as a person, door, path, or tree.
- [ ] Check it at close, normal, and far zoom levels.
- [ ] Check that its name and type remain readable when selected.
- [ ] Check that it still matches the chosen art style beside previously approved assets.
- [ ] Check that it does not overlap, float, clip into terrain, block paths, or cover other selected items.
- [ ] Check that the asset's animation starts, pauses, and resumes correctly if it is animated.
- [ ] Check the file with the glTF validator and preview it in VS Code, then check it again in the running game.
- [ ] Approve one asset before making many variations of that asset type.

### 3D design workflow and tools

- [ ] Use Blender as the main visual design tool for making and editing scene models; use VS Code to build the website and connect the models to the game.
- [ ] Make a short visual guide before producing lots of assets: shapes, colors, materials, lighting, model scale, terrain style, and how people and animals should look.
- [ ] Keep the empty-Earth starting screen free of scenery that the player has not added; design visual styles for additions without automatically placing them.
- [ ] Block out one scene in Blender to test composition, camera, lighting, colors, and scale before making detailed models.
- [ ] Turn the blockout into a visually finished sample only for checking asset quality; do not use it as a prefilled new world.
- [ ] Design reusable model families such as several house shapes, tree types, rocks, and path pieces that fit the same visual guide.
- [ ] Create useful model variations with changes to shape, material, and size rather than duplicating identical scenery everywhere.
- [ ] Preview exported models in VS Code with the **glTF Tools** extension by Cesium (`cesium.gltf-vscode`) to inspect glTF/GLB files.
- [ ] Use the extension's glTF validation to catch broken model files before adding them to the app.
- [ ] Treat the VS Code extension as a model preview and validation helper; still check the model inside WorldWeaver because the app has its own camera, lights, colors, and layout.
- [ ] Use Blender to fix visual problems that a preview reveals, then export and check the model again.
- [ ] Export suitable assets as `.glb` so the model and its textures can travel together as one file.
- [ ] Review the result from the player's camera angle and at both close and far distances; a model that looks good in Blender may be hard to read in the game.
- [ ] Keep asset names, folders, scale, and materials consistent so the generator can find and reuse them.
- [ ] Finish and review one cohesive set of assets before adding lots of different styles.

### Asset preparation

- [ ] Download the selected Kenney Nature Kit and Building Kit archives.
- [ ] Inspect each archive's included license, file formats, model scale, and texture files before copying assets.
- [ ] Keep any included license files with the imported assets.
- [ ] Add only the specific models needed for the first reference village instead of importing every asset.
- [ ] Record the exact imported asset paths and credits in `docs/asset-credits.md`.
- [ ] Create an asset catalog for houses, trees, rocks, paths, bridges, lamps, benches, and characters.
- [ ] For each catalog item, record model path, scale, orientation, ground contact, variants, and placement rules.
- [ ] Normalize model origins, scale, and orientation so objects sit on the ground correctly.
- [ ] Use Blender only where a model needs an edit or conversion; preserve original files where practical.
- [ ] Export and check models in the browser before adding them to world generation.
- [ ] Load GLB or glTF models with the engine's model loader.
- [ ] Cache shared models so repeated trees or props do not download or parse over and over.
- [ ] Show a useful fallback object and message when a model is missing.
- [ ] Preserve rigs and animation clips for any animated character models.

### Reference village

- [ ] Make one small reference village before trying to create unlimited terrain.
- [ ] Include several recognizable buildings with roofs, doors, windows, and consistent scale.
- [ ] Add terrain with gentle height changes instead of a flat field.
- [ ] Add a connected path network between homes and key places.
- [ ] Add groups of trees, rocks, flowers, and grass with controlled variation.
- [ ] Add a river, pond, or other water feature with clear banks.
- [ ] Place buildings, trees, props, and paths so they do not intersect or float.
- [ ] Keep building entrances reachable from paths.
- [ ] Add a small number of useful details such as signs, fences, lamps, and benches.
- [ ] Use a shared palette and material style so the scene looks like one world.
- [ ] Tune sky, lighting, shadows, water, and distance fog together.
- [ ] Keep lighting soft enough to see dark and light models clearly.
- [ ] Use character models that fit the same art style.
- [ ] Add idle and walking animations if the model pack includes appropriate animation clips.
- [ ] Check that character movement does not look like sliding or pass through buildings.
- [ ] Save overview and close-up screenshots of the reference scene as a visual standard.

**Phase 4 is done when:** the empty Earth looks intentional, added details look like the exact things the player requested, the visual style is consistent at planet and local scale, and screenshot review shows no obvious placeholder art, floating objects, intersections, or scale problems.

## Phase 5 — Travel from Earth into a world

- [ ] Let the player enter a selected location's scene from the Earth view.
- [ ] Add a smooth camera transition that makes it clear the player is leaving the globe and arriving at a local scene.
- [ ] Keep a visible return-to-Earth control throughout the local-scene view.
- [ ] Show the selected Earth location and the local scene name during travel.
- [ ] Keep the camera from clipping through terrain or buildings.
- [ ] Let the player orbit, pan, and zoom the local scene with mouse and touch.
- [ ] Add a camera reset that frames the whole local scene.
- [ ] Add a selected-object outline or other clear selection cue.
- [ ] Let users select places, objects, and residents in the 3D scene.
- [ ] Keep selections synchronized with the place and resident lists.
- [ ] Open the correct detail panel when a scene item is selected.
- [ ] Show a short tooltip with an item's name when the pointer hovers over it.
- [ ] Make important controls usable with a keyboard, not only a mouse.
- [ ] Add a short first-use hint for scene movement controls.
- [ ] Ensure UI panels remain usable while the camera is moving.

**Phase 5 is done when:** a player can go from Earth to a local 3D scene, explore and select its contents, then return to Earth without losing their place.

### More 3D ideas for exploration and building

These ideas make the 3D world more fun to explore and shape. Add them after the basic Earth-to-world controls work. They must follow the main rule: show only details the player has added or explicitly chosen to generate.

#### Explore at different scales

- [ ] Add three clear view levels: whole planet, selected region, and close local view.
- [ ] Let the player zoom from orbit toward the selected place and clearly see the scale change.
- [ ] Add a small globe locator in local view so the player can tell where they are on Earth.
- [ ] Add a north/compass indicator and a scale bar in local view.
- [ ] Add an optional map view that labels only places already present in the world.
- [ ] Let the player bookmark a view and return to it later.
- [ ] Add a cinematic orbit button that slowly circles the current scene, with a stop button.
- [ ] Keep all cinematic camera movement optional and let the player interrupt it at any time.
- [ ] Add a photo mode that hides panels, frames the selected view, and saves a screenshot.
- [ ] Use camera presets such as planet overview, selected object, landscape, and resident view.

#### Give the player direct 3D building tools

- [ ] Add an optional place mode: choose a detail the player has already described, point to a spot, preview it, then confirm placement.
- [ ] Let the player move, rotate, resize, recolor, or remove a selected object using clear on-screen controls.
- [ ] Show a translucent placement preview before an object is committed to the saved world.
- [ ] Snap roads, bridges, fences, and paths to terrain when the player requests those items.
- [ ] Offer undo and redo buttons near the 3D view.
- [ ] Show a side-by-side before/after preview for large terrain or climate edits.
- [ ] Add a small brush only for explicit player actions such as painting a forest after the player has added that plant type.
- [ ] Let the player choose brush size, spacing, and count before placing repeated items.
- [ ] Never turn a single tree or animal request into a whole forest or herd without the player's choice.
- [ ] Add a visible object inspector with name, type, size, position, appearance, and any behavior rules.
- [ ] Let the player edit object details in the inspector and update only that object.
- [ ] Show warnings before moving or deleting a place that has residents or objects connected to it.

#### Make the world respond visibly to time

- [ ] Add a timeline with pause, one-step advance, and optional faster playback.
- [ ] Add a clear date or world-day label that changes with each step.
- [ ] Add a time-lapse view that shows only changes that actually occurred between saved time steps.
- [ ] Let the player scrub back through saved history without overwriting the current state.
- [ ] Show a short event marker above the location where an event actually happened.
- [ ] Animate population changes with a small, readable effect and show the old and new counts.
- [ ] If the player added a plant and enabled its growth rule, show gradual growth across time steps rather than instantly replacing it with a mature forest.
- [ ] If the player added people and enabled population growth, show births, movement, or settlement growth only when the saved rules allow it.
- [ ] Add weather visuals only after the player has added or enabled a weather system.
- [ ] Let the player open a "why did this change?" explanation linked to the rule, resource, or event behind it.
- [ ] Keep simulation changes deterministic from the saved world state and time step so revisiting history is consistent.

#### Add detail without clutter

- [ ] Use gentle glow, a ring, or a clean outline to show what is selected.
- [ ] Use labels that appear near the selected object and fade or simplify when zoomed out.
- [ ] Group crowded labels into a count badge that opens the group when selected.
- [ ] Use separate optional visual layers for terrain names, routes, resources, life, people, and events.
- [ ] Let the player turn each map layer on or off without deleting its world data.
- [ ] Add a minimap only in local exploration, and keep it small enough not to cover the scene.
- [ ] Use environmental sound only as an optional setting, with volume and mute controls.
- [ ] Add simple ambient motion, such as a water shimmer or slow cloud movement, without making the camera or scene distracting.
- [ ] Keep interaction animations short and calm; avoid jump scares, flashing, and strong camera shake.
- [ ] Show a clear empty-state message when a region has no player-added objects.

#### Check real 3D quality

- [ ] Test Earth, terrain, water, one object, one living thing, and a small population in the real game camera.
- [ ] Check every model in bright daylight, shade, and at night if those lighting states exist.
- [ ] Check that colors remain readable for color-blind players and do not rely on color alone to identify object types.
- [ ] Check object silhouettes at phone size and at the farthest camera distance where they appear.
- [ ] Check that selecting an item never causes a sudden camera jump that loses the rest of the scene.
- [ ] Compare the model preview in VS Code with the model inside the game and fix any lighting or scale mismatch.
- [ ] Keep screenshots of before-and-after visual changes so a reviewer can see what improved.


### More 3D ideas: shape Earth one feature at a time

- [ ] Add a planet-layer switcher for land height, ocean depth, temperature, rainfall, minerals, life, and settlements; toggling a layer changes the view only and never deletes data.
- [ ] Let the player choose a specific map location before adding any surface feature.
- [ ] Add a terrain edit preview with the selected feature name, size, height, and exact position before the player confirms.
- [ ] Add landforms one at a time: hill, mountain, valley, cliff, canyon, crater, dune, island, and plain.
- [ ] Let the player choose whether an added mountain is one peak, a ridge, or a small range.
- [ ] Add water features one at a time: pond, lake, river, waterfall, sea, or ocean.
- [ ] Make rivers follow a visible route downhill and meet lakes or oceans cleanly when the player requests a connection.
- [ ] Add a clear shoreline and underwater edge so water depth is visible from orbit and in close view.
- [ ] Let the player select a ground material—stone, sand, soil, snow, ice, or volcanic rock—only after that material is added or chosen.
- [ ] Show terrain height with a subtle color ramp and optional contour lines that can be turned on or off.
- [ ] Add a cross-section view that shows the selected terrain from the side, including height and layers, without changing the normal 3D scene.
- [ ] Add an optional world grid and coordinate readout for precise placement; hide them for a clean view.
- [ ] Make one terrain edit affect only the selected region unless the player chooses a planet-wide change.
- [ ] Let the player compare a terrain area before and after an edit before saving the change.
- [ ] Add mountains, lakes, and islands with a consistent edge style, scale, and lighting so they look like parts of the same planet.
- [ ] Add clouds, storms, rain, snow, auroras, or seasonal color changes only after the player adds or enables the matching weather or climate rule.
- [ ] Keep the night side dark except for natural light sources the player has added; never invent city lights.
- [ ] Make a small time-of-day control that moves the sun and shadows without changing the world's saved objects.
- [ ] Add a planet rotation speed control and a stop button for people who want to inspect the surface.
- [ ] Include a quick return-to-empty-Earth action that changes the view without resetting the player's saved world.

### More 3D ideas: design life and its DNA

- [ ] Add a species-creation panel with name, body shape, size, colors, movement, habitat, food, lifespan, and reproduction settings.
- [ ] Turn those chosen traits into a visible 3D preview before the species is added to the world.
- [ ] Let the player choose whether a species begins as one individual, a pair, a group, or an exact population count.
- [ ] Keep the initial count at zero until the player adds the species.
- [ ] Give each species a saved identity and visual model so it remains recognizable after reloading.
- [ ] Let the player choose or describe traits such as wings, fins, legs, shell, fur, scales, leaves, or unusual features.
- [ ] Build the model from the selected traits in a consistent style; do not make a random creature that ignores the player's description.
- [ ] Let the player inspect the species' habitat, diet, needs, movement, and population rules.
- [ ] Add visible habitat boundaries only when the player sets them or a species definition requires them.
- [ ] Let the player decide whether a species is allowed to reproduce, migrate, compete, or interact with another species.
- [ ] Show a simple ecosystem relationship view that appears only when the player opens it.
- [ ] Draw a clear link between two species only when a saved rule connects them, such as food, protection, or competition.
- [ ] Show a warning when a newly added species has no suitable habitat or food, then let the player decide how to handle it.
- [ ] Let the player turn a population rule off without deleting the individuals already present.
- [ ] Keep humans as a species the player must explicitly create; do not add people when creating a planet, landform, plant, or animal.
- [ ] Add a human or resident design panel with appearance, clothing, name, starting group size, and behavior rules when the player chooses to create people.
- [ ] Show each person's saved identity and location, even when many people are rendered together as a visible crowd.
- [ ] Use a selected-person view to zoom into a person or animal and inspect its details without losing the planet's location.
- [ ] Show births, deaths, movement, and population totals in the timeline only when those systems have been introduced and enabled.
- [ ] Explain population changes with a short cause such as food, habitat, reproduction rule, or player action.
- [ ] Never make the population jump from zero to a large group without an explicit creation action or a visible sequence of enabled simulation steps.

### More 3D ideas: show how the world has changed

- [ ] Add a world-history timeline with saved checkpoints named by the player's actions, such as “first lake” or “first people.”
- [ ] Let the player scrub through checkpoints and watch only the changes that occurred between them.
- [ ] Add an optional side-by-side comparison of two saved versions of the same area.
- [ ] Highlight new, changed, and removed objects with different temporary outlines during history playback.
- [ ] Let the player select a change marker to see the exact instruction and details that caused it.
- [ ] Add a world statistics card that reports only facts that exist in saved data, such as land area, number of added species, population, or number of places.
- [ ] Keep statistics hidden until the player opens the card so the scene stays clean.
- [ ] Add a “show me what changed” button after one time step and focus the camera on the changed object or location.
- [ ] Include a “nothing changed” message when the simulation step has no valid changes; do not create a fake event to fill the screen.
- [ ] Let the player export a screenshot or a short orbit clip of the current world state.
- [ ] Keep a private, local visual history so screenshots or history do not upload the player's world anywhere without their choice.

## Phase 6 — Build the cumulative World DNA and incremental editor

- [ ] Define a versioned World DNA structure that stores the current world state, not a one-shot instruction to fill in a complete world.
- [ ] Create a genuinely empty starting state: Earth only, with no modeled plants, animals, people, buildings, towns, or civilization.
- [ ] Make the first screen clearly show that the world is empty and waiting for the player's first addition.
- [ ] Do not silently insert a sample town, humans, animals, plants, or landmarks into a new world.
- [ ] Store every player-approved addition with a stable ID, type, name, details, and place in the world.
- [ ] Store the original instruction and the specific world changes it caused.
- [ ] Treat each new instruction as a patch to the existing world; preserve all unrelated things already added.
- [ ] Let one instruction add multiple details only when the player actually asked for those details.
- [ ] Do not create humans just because the player asks for a town, and do not create animals just because the player asks for plants.
- [ ] Ask a short question or show a preview when an instruction could change the world in several very different ways.
- [ ] Show a clear success message describing exactly what was added, changed, or removed.
- [ ] Provide undo for the last accepted world change.
- [ ] Let the player inspect and edit the saved World DNA so they can control every current detail.
- [ ] Keep a history of additions and changes so the player can see how the world grew.
- [ ] Save the world seed and use it only for variation in details the player has asked to create.
- [ ] Keep the same accepted additions and layout when the same save is reopened.
- [ ] Build a rules list that records how existing things can affect each other.
- [ ] Only activate ecosystem rules when the required lifeforms and conditions exist in the world.
- [ ] Only activate human behavior and population rules after the player adds humans.
- [ ] Let the player choose whether time is paused, advanced one step, or allowed to run.
- [ ] Make time advancement the moment when configured growth and population changes may happen.
- [ ] Explain why a population grew, changed, or stayed the same using the world conditions and rules.
- [ ] Do not invent a new species, person, settlement, or civilization as an unexplained side effect.
- [ ] Allow the player to remove an addition and show which dependent details may be affected before confirming.
- [ ] Define what happens to dependent items when their supporting detail is removed.
- [ ] Convert the current world state into scene data for the renderer without changing its meaning.
- [ ] Map each added thing to an asset or a visual representation that matches its saved details.
- [ ] Use reusable models, procedural placement, modular landmarks, and nearby chunks to render the world efficiently.
- [ ] Generate only the nearby chunks needed around the camera and reuse or unload them as it moves.
- [ ] Simplify distant scenery with level of detail or simpler models.
- [ ] Do not create every terrain tile, building, or prop as a separate AI image or expensive mesh.
- [ ] Keep paths reachable and avoid overlapping or floating objects as the player adds scenery.
- [ ] Show a readable fallback when a requested detail cannot be represented yet.
- [ ] Keep the current offline mode clear unless an AI service is actually connected.
- [ ] If an AI service is added later, explain what data is sent and provide clear loading and error states.

**Phase 6 is done when:** a new save contains only empty Earth; each instruction adds only its requested details; all additions persist and can be inspected; no humans or other life appear unless introduced; and any later population growth happens gradually through visible, understandable simulation rules.

## Phase 7 — Grow life and population only after the player adds it

- [ ] Let the player add the first plant, animal, or other lifeform explicitly; keep the world lifeless until then.
- [ ] Let the player add humans explicitly; never assume humans are present.
- [ ] Give each introduced lifeform a clear name, appearance, traits, needs, habitat, and population count.
- [ ] Show each introduced species' or resident's details in an inspectable panel.
- [ ] Let a player choose a starting population when they introduce a population.
- [ ] Keep population at zero until that lifeform or group is introduced.
- [ ] Make population growth depend on introduced lifeforms, available resources, habitat, and the world's saved rules.
- [ ] Advance population gradually through time steps instead of instantly filling the world.
- [ ] Show the reasons behind births, growth, decline, migration, or extinction in simple language.
- [ ] Allow the player to pause population changes and review what will happen next.
- [ ] Keep new kinds of species or people from appearing without a player instruction or an explicit enabled rule.
- [ ] Give each resident a clear name and visible appearance.
- [ ] Show each resident's personality, interests, home, goals, relationships, and routine in the detail panel.
- [ ] Connect each resident to a scene location so their position is visible in the 3D world.
- [ ] Add simple routes residents can use to walk between reachable locations.
- [ ] Keep residents from walking through buildings, water, or blocked terrain.
- [ ] Give residents an idle state when they are not traveling.
- [ ] Let residents react to events that match their interests or location.
- [ ] Make character routines understandable from the scene and detail panel.
- [ ] Keep each resident's memories short, visible, and consistent with recent events.
- [ ] Make conversations use the speaker's interests, memories, and current event.
- [ ] Avoid repeating the same dialogue too often.
- [ ] Label conversations and events as simulated behavior when no AI service is connected.
- [ ] Show where an event happened in the local scene.
- [ ] Let the player select an event to focus its location.
- [ ] Make advancing a day visibly change something in the scene.
- [ ] Make pause stop all time-based changes that should stop.
- [ ] Make world level changes visible through new details, places, or routines.
- [ ] Keep higher levels varied but consistent with the world prompt and art style.
- [ ] Add an event history the player can review without losing the current scene.
- [ ] Keep event history and memories within a reasonable saved-data limit.

**Phase 7 is done when:** the player can introduce life and people explicitly, observe populations develop one time step at a time, understand why changes happen, and keep the world empty of anything they have not added.

## Phase 8 — Save data and recovery

- [ ] Save the selected view, Earth location, local camera, and current scene state.
- [ ] Save any procedural seed needed to reconstruct the same scene.
- [ ] Keep saved-world data independent from temporary rendering objects.
- [ ] Debounce frequent saves so small camera movements do not constantly write to storage.
- [ ] Show saving, saved, and save-error states accurately.
- [ ] Explain what to do if the browser blocks local storage or the save is full.
- [ ] Add an export option that downloads a world as a JSON file.
- [ ] Add an import option that validates a world file before loading it.
- [ ] Confirm before replacing the current world with an imported file.
- [ ] Keep old saves loadable through versioned migrations.
- [ ] Recover safely if an imported world contains missing models or unsupported values.
- [ ] Keep save, reset, new-world, and import actions from silently deleting work.
- [ ] Let users undo supported changes without undoing an unrelated camera move.
- [ ] Test that reloading the page restores the same world and scene.

**Phase 8 is done when:** worlds reopen in the same state, older saves remain usable, and import/export errors do not erase current work.

## Phase 9 — Accessibility, mobile, and performance

- [ ] Check that all important controls work with keyboard focus and Enter/Space.
- [ ] Provide text labels for scene actions that are otherwise shown only as icons.
- [ ] Keep selected objects distinguishable without relying only on color.
- [ ] Ensure labels have readable contrast against both light and dark scenery.
- [ ] Respect reduced-motion preferences for camera transitions and UI movement.
- [ ] Check pointer and touch targets on phones and tablets.
- [ ] Keep pinch-to-zoom from accidentally scrolling the page while the scene is active.
- [ ] Check the layout in portrait and landscape phone orientations.
- [ ] Test with WebGL unavailable and show a useful fallback.
- [ ] Reuse model geometry and materials for repeated objects.
- [ ] Instance repeated static props where it helps performance.
- [ ] Limit expensive shadows and high-cost effects.
- [ ] Use lower-detail settings for weaker devices.
- [ ] Measure scene loading time, frame rate, and asset download size.
- [ ] Record the tested browser, device, and scene for every performance result.
- [ ] Aim for at least 30 FPS in the reference village on tested devices; record results instead of claiming the target is met without measurements.
- [ ] Check that memory use does not grow every time the camera moves between chunks.
- [ ] Check that generation and model loading show progress and do not freeze the interface.

**Phase 9 is done when:** the experience stays usable with keyboard, touch, reduced motion, and the devices that are documented as tested.

## Phase 10 — Review, documentation, and release readiness

- [ ] Run the app using the setup documented in the README.
- [ ] Check browser console output for errors during startup and common actions.
- [ ] Check a fresh browser with no saved world.
- [ ] Check a browser with an older saved world.
- [ ] Check world generation for each supported theme.
- [ ] Check adding and removing a place, object, or resident with supported sentence patterns.
- [ ] Check routes between named places.
- [ ] Check selecting items from the map, scene, and lists.
- [ ] Check Earth-to-scene travel and return-to-Earth navigation.
- [ ] Check save, reload, new world, reset, export, and import.
- [ ] Check mouse, keyboard, and touch controls.
- [ ] Inspect at least three different generated scenes from overview and close-up distances.
- [ ] Fix missing models, missing textures, floating items, bad scale, intersections, and confusing labels.
- [ ] Keep a short list of known limitations in the README.
- [ ] Update the README with installation, run instructions, controls, supported prompts, and save behavior.
- [ ] Document which character behavior is simulated and whether any remote AI service is connected.
- [ ] Document how to add a model, update the asset catalog, and check its license.
- [ ] Document how to make a world scene and debug a missing-asset fallback.
- [ ] Update asset credits when imported models change.
- [ ] Review the TODO after each major phase; move only work that is actually finished to Completed.
- [ ] Keep each unfinished checkbox specific enough that a coding assistant can implement and verify it.
- [ ] Do not mark a task complete because code was written; verify its visible behavior in the running app.

**Release-ready when:** the main Earth-to-world journey works, prompts create useful reusable scenes, saved worlds survive reloads, mobile and desktop layouts are usable, and documented checks have been completed.

## Not checked in this repository review

- [ ] Browser runtime behavior and console errors.
- [ ] Current desktop or phone appearance in a live preview.
- [ ] Actual frame rate, loading time, or device performance.
- [ ] Kenney archive contents, imported model files, or model licenses.
- [ ] Whether every supported sentence pattern behaves correctly in practice.
- [ ] Accessibility with keyboard, screen reader, or WebGL-disabled browser.
- [ ] Saved-world compatibility across a fresh browser reload.

## Completed after implementation review

Move tasks here only after they have been implemented and checked in the running app. The existing foundations listed near the top are already present in the reviewed repository; they are recorded there so this section does not imply that unbuilt 3D work is complete.
