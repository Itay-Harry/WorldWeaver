# WorldWeaver TODO

## Recommended build order
1. Preserve and inspect the existing app and saved-world format.
2. Build the polished 3D reference village and reusable asset catalog below.
3. Connect prompt generation to those assets and placement rules.
4. Integrate Earth-to-world navigation, layout, and Worldfolk progression.
5. Verify appearance, performance, and saved-world compatibility before marking tasks complete.

## Current review
- [ ] Replace the 2D canvas-only globe experience with a real Three.js 3D Earth and world scene.
- [ ] Keep existing prompt creation, locations, Worldfolk, conversations, events, and local saving working.
- [ ] Redesign the crowded three-column dashboard so the 3D scene is the main focus.

## 3D world experience
- [ ] Keep Earth as the starting view and smoothly zoom from a selected location into its world scene.
- [ ] Show places, objects, Worldfolk, and events as visible scene elements that can be selected.
- [ ] Add useful mouse, keyboard, and touch controls, plus a clear way to return to Earth.

## 3D visual design and asset workflow

The priority here is the appearance of the world itself: buildings, terrain, vegetation, materials, and characters. Camera and dashboard changes alone do not complete this work.

### 1. Establish the visual style
- [x] Choose a cohesive stylized look with a shared color palette, model detail level, and material treatment. (Colorful low-poly storybook village; see docs/asset-credits.md.)
- [x] Select a matching set of ready-made 3D assets from Kenney (https://kenney.nl/assets). Check each pack's actual formats and license before importing. (Nature Kit + Building Kit selected; download/archive inspection remains pending.)
- [x] Record asset sources and licenses in an asset credits document. Avoid mixing incompatible realistic and low-poly packs. (docs/asset-credits.md)
- [ ] Keep VS Code/Copilot responsible for integration and behavior; use finished models for detailed objects rather than assembling the entire world from placeholder boxes.

### 2. Prepare reusable models
- [ ] Use Blender (https://www.blender.org/) when models need visual edits, format conversion, or unique details; export glTF/GLB models for Three.js.
- [ ] Standardize model scale, orientation, ground contact, origins, and material names. Verify exported models in the browser.
- [ ] Create an asset catalog mapping categories such as house, tree, bridge, and person to model paths, dimensions, variants, and placement rules.
- [ ] Load models with Three.js GLTFLoader, cache shared assets, and handle missing files with a clear message and a usable fallback.
- [ ] Preserve character rigs and animation clips during export; ensure animated characters can move independently.

### 3. Build one polished reference village
- [ ] Create a small reference scene with several distinct houses, a path network, trees, a water feature, and moving characters.
- [ ] Make buildings recognizable through roofs, doors, windows, and coherent proportions.
- [ ] Shape terrain with gentle height variation and natural grass, rock, and riverbank transitions.
- [ ] Place buildings on the ground, keep entrances reachable, and prevent trees, paths, and buildings from overlapping incorrectly.
- [ ] Add restrained variation in vegetation size, rotation, and grouping; use props such as lamps, benches, fences, and flowers where they make sense.
- [ ] Tune sunlight, shadows, sky, water, and subtle distance fog together. Avoid overly dark objects, harsh glare, and mismatched materials.
- [ ] Add matching character models with idle and walking animations; avoid sliding feet and walking through buildings.
- [ ] Capture overview and close-up views of this scene as the visual reference for later worlds.

### 4. Apply the same quality to generated worlds
- [ ] Convert prompts into structured scene descriptions that select assets and layout rules from the catalog.
- [ ] Reuse modular models with controlled variations instead of generating every tile or object separately.
- [ ] Preserve the chosen art style across biomes and world levels; higher levels should add meaningful variety and detail.
- [ ] Use an explicit fallback for unsupported objects and explain limitations instead of silently claiming every prompt is fully represented.
- [ ] Keep seeded placement repeatable so reopening a saved world preserves its layout.

### 5. Verify visual quality and speed
- [ ] Compare the reference village and at least three different generated scenes at both overview and close-up distances.
- [ ] Check for missing textures, floating objects, incorrect scale, overlapping surfaces, and broken animations.
- [ ] Reuse geometry and materials, instance repeated static props where appropriate, simplify distant objects, and limit expensive shadows.
- [ ] Measure loading time, frame rate, and asset download size on a named desktop and phone or available mobile test environment; record results and any untested devices.
- [ ] Aim for a steady 30 FPS or better in the reference village on the tested devices, with a lower-detail option when needed. Treat this as a target, not an unverified guarantee.
- [ ] Document asset folders, adding a new model, Blender export steps, and how the prompt system selects models.

**Done when:** the reference village and generated scenes share a coherent style, use recognizable models rather than final placeholder shapes, have no obvious placement or material defects, and have recorded browser performance checks.

## Fast terrain generation
- [ ] Turn each prompt into a compact world description (biome, colors, terrain, places, people, and landmarks).
- [ ] Build terrain from reusable meshes/materials and seeded procedural placement.
- [ ] Generate and reuse nearby chunks as the camera moves; simplify distant terrain with level of detail.
- [ ] Build landmarks from reusable modular pieces.
- [ ] Do not generate every tile, building, or prop individually with an image generator or AI.
- [ ] Show honest progress and useful error messages during scene creation.

## Layout
- [ ] Make the 3D scene the large central focus.
- [ ] Move world creation and changes into a collapsible side panel.
- [ ] Show selected place or character details in a separate panel that can close.
- [ ] Put pause, advance-day, and recent events into a compact bottom timeline.
- [ ] On phones, keep the scene full-size and use slide-up panels instead of narrow columns.
- [ ] Use readable text and touch-friendly controls; remove the permanent crowded legend and excess small cards.

## Worldfolk and progression
- [ ] Give each character a visible name, appearance, personality, home, goals, relationships, routines, and memories.
- [ ] Let characters move, react to events, and have conversations that fit their traits and memories.
- [ ] Make world levels and character/world changes visible after advancing a day.
- [ ] Let higher world levels add richer terrain, places, routines, and interactions.
- [ ] Describe simulated behavior honestly; do not claim the characters are truly AI-trained unless an AI service is connected.

## Preserve and review
- [ ] Keep older saved worlds working by supplying defaults for any new data fields.
- [ ] Organize the JavaScript into clear modules or focused functions.
- [ ] Show a useful example world and an obvious first action for new players.
- [ ] Inspect the browser preview on desktop and phone, then fix visible layout problems and obvious runtime errors.
- [ ] Update the README with setup instructions, controls, and what is simulated versus connected to an AI service.
