# WorldWeaver TODO

## Current review
- [ ] Replace the 2D canvas-only globe experience with a real Three.js 3D Earth and world scene.
- [ ] Keep existing prompt creation, locations, Worldfolk, conversations, events, and local saving working.
- [ ] Redesign the crowded three-column dashboard so the 3D scene is the main focus.

## 3D world experience
- [ ] Keep Earth as the starting view and smoothly zoom from a selected location into its world scene.
- [ ] Show places, objects, Worldfolk, and events as visible scene elements that can be selected.
- [ ] Add useful mouse, keyboard, and touch controls, plus a clear way to return to Earth.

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
