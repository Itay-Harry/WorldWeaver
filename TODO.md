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
- [ ] The existing Earth map shows world markers, but those markers are not a detailed explorable landscape.
- [ ] The planned Kenney packs are documented but absent from the repository; the asset credit document says archive inspection is still pending.
- [ ] The current source is concentrated in one large `app.js`; new 3D rendering should not make it harder to maintain.
- [ ] The current three-column layout gives the globe a constrained area and spreads attention across many small cards.
- [ ] Saved data, rendering, phone controls, and performance have not been runtime-verified as part of this review.

## Product target

WorldWeaver's goal is to let a prompt define a world's **DNA**: a structured blueprint for how that world is built and how its parts affect one another. From that blueprint, the app should make the whole world—its terrain, climate, oceans, biomes, resources, lifeforms, places, people, cultures, rules, and events—and let the player explore it from Earth down to a local 3D scene.

The world should feel like one connected system. For example, climate shapes the biomes; biomes shape which plants and animals can live there; resources influence where people build; and places, relationships, and world rules shape residents' routines and events. A world can be fantastical and still have consistent rules.

The first reference village is only a **visual quality benchmark** for models, lighting, camera, and controls. It is not the finished world generator and must not become a fixed village copied into every prompt. The generator must be able to make different kinds of complete worlds from the user's ideas.

**Important design rule:** make worlds from reusable systems, models, scene pieces, and chunks. Do not create every terrain tile or prop one by one with AI. Generate a structured world blueprint, use efficient procedural rules and reusable assets to build it, and show a clear fallback when a requested feature is not supported.

## Recommended build order

1. Protect the current browser game and its saved-world format.
2. Improve the main screen layout and agree on a 3D visual reference.
3. Add a Three.js renderer alongside the existing canvas, then move the Earth view into 3D.
4. Build one small, polished local scene and a clear Earth-to-scene journey.
5. Connect the existing prompt and world data to scene layouts using a reusable asset catalog.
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

**Phase 4 is done when:** the reference village has a consistent, recognizable style, useful models rather than final placeholder boxes, and no obvious floating, overlap, or scale problems.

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

## Phase 6 — Build the world's DNA and generate the complete world

- [ ] Define a versioned World DNA data structure: a structured blueprint, not one long unorganized prompt.
- [ ] Store the original prompt, world seed, world identity, and chosen generation options in the blueprint.
- [ ] Include world-scale properties when relevant, such as land and ocean layout, climate, day length, sky, gravity, and special rules.
- [ ] Describe regions with connected data for terrain, climate, biomes, resources, and landmarks.
- [ ] Describe ecosystems with plants, animals, and other lifeforms that fit the world's regions and rules.
- [ ] Give generated species visible traits, needs, habitats, and adaptations that match their environment.
- [ ] Describe settlements, buildings, cultures, and routines in ways that fit local resources and world conditions.
- [ ] Describe residents with appearance, personality, home, interests, relationships, goals, and memories.
- [ ] Describe world rules such as ordinary physics, fantasy rules, or special environmental limits.
- [ ] Describe event rules that connect weather, ecosystems, places, and residents.
- [ ] Convert the user's prompt into the World DNA blueprint before building the scene.
- [ ] Keep the blueprint inspectable so the player can see the main choices used to make their world.
- [ ] Let the player change parts of the blueprint without losing unrelated world details.
- [ ] Define how one blueprint change updates dependent details; for example, a climate change may affect biomes, species, and settlements.
- [ ] Validate the blueprint for missing or conflicting information and choose sensible defaults.
- [ ] Keep a clear, honest note when an idea could not be represented or simulated.
- [ ] Convert the existing world object into a clear scene description for renderer use.
- [ ] Map supported prompt ideas to scene settings such as biome, terrain, palette, lifeforms, and landmark types.
- [ ] Turn recognized prompt details into a structured list of places, residents, and objects.
- [ ] Connect each structured item to an asset catalog entry or an explicit fallback.
- [ ] Keep the existing deterministic seed so the same prompt and saved world can reproduce placement.
- [ ] Use procedural placement rules to create varied layouts from reusable models.
- [ ] Use reusable modular pieces for large landmarks instead of hand-building every tile.
- [ ] Generate only the nearby chunks needed around the camera.
- [ ] Reuse or unload chunks as the camera moves to keep memory use controlled.
- [ ] Simplify distant scenery with level of detail or simpler models.
- [ ] Avoid creating each tile, building, or prop as a separate AI image or separate expensive mesh.
- [ ] Keep paths connected and entrances reachable in generated layouts.
- [ ] Avoid overlapping houses, trees, paths, characters, and water.
- [ ] Keep generated objects grounded on uneven terrain.
- [ ] Keep consistent art direction when a world changes biome or level.
- [ ] Add a readable fallback for an unsupported prompt detail.
- [ ] Explain when a requested detail was not matched, and offer the nearest supported option.
- [ ] Show real progress steps during generation rather than a fake delay.
- [ ] Let the player cancel a generation that takes too long.
- [ ] Keep the current no-network mode clearly described unless an AI service is actually connected.
- [ ] If an AI service is added later, explain what data is sent and provide clear loading and error states.
- [ ] Do not claim that a world is unlimited, AI-generated, or fully simulated unless the implementation supports that claim.

**Phase 6 is done when:** a prompt produces a saved, inspectable World DNA blueprint and a coherent world whose terrain, climate, biomes, life, places, people, and rules fit together; repeated generation with the same seed is consistent; unsupported details receive an honest fallback; and scene size does not grow by creating every tile separately.

## Phase 7 — Improve residents, events, and progression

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

**Phase 7 is done when:** residents and events are visible in the scene, their behavior reflects saved world data, and advancing a day creates a clear but honest change.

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
