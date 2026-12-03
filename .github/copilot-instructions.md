# Copilot instructions for WorldWeaver

- Treat the user's latest request as an instruction to do the requested work in the app. Do not turn it into a new TODO, plan, or checklist unless the user asks for one.
- Before editing, inspect the relevant current files and preserve working features, including prompt-based world creation, locations, Worldfolk, conversations, events, and local saves.
- Make focused changes in the existing project. Do not replace the app or change its language without a clear need.
- For the planned 3D experience, use JavaScript and Three.js. Keep the existing site usable while integrating the Earth view, world scene, and navigation.
- Follow docs/asset-credits.md for the selected Kenney low-poly assets. Check the actual files and their included license before using them. Prefer reusable models and shared assets; do not generate every tile or prop separately.
- Do not add placeholder instructions instead of implementing the requested feature. Do not mark a TODO complete unless the code change is implemented and checked.
- Do not commit node_modules, secrets, or unrelated local files. Explain dependency or project setup changes in the final summary.
- Do not change GitHub repository visibility, sharing, Windows folder permissions, or user access unless the user specifically asks for that change.
- After coding, summarize what changed and what you actually checked. Be clear about anything that still needs manual verification.