(() => {
  "use strict";

  const examples = [
    "A floating city above the clouds where airships carry curious travelers.",
    "A quiet town where every building is made of candy.",
    "An underwater research station with friendly robots.",
    "A forest where the trees move to follow the sun.",
    "A space station with a library, a garden, and explorers."
  ];
  const realPlaces = [
    { pattern: /\bnorth america\b/, name: "North America", lon: -102, lat: 41, type: "Continent" },
    { pattern: /\bsouth america\b/, name: "South America", lon: -60, lat: -15, type: "Continent" },
    { pattern: /\beurope\b/, name: "Europe", lon: 15, lat: 50, type: "Continent" },
    { pattern: /\bafrica\b/, name: "Africa", lon: 20, lat: 0, type: "Continent" },
    { pattern: /\basia\b/, name: "Asia", lon: 100, lat: 40, type: "Continent" },
    { pattern: /\baustralia\b/, name: "Australia", lon: 133, lat: -25, type: "Continent" },
    { pattern: /\bnew york(?: city)?\b/, name: "New York City", lon: -74.006, lat: 40.7128 },
    { pattern: /\blos angeles\b/, name: "Los Angeles", lon: -118.2437, lat: 34.0522 },
    { pattern: /\bsan francisco\b/, name: "San Francisco", lon: -122.4194, lat: 37.7749 },
    { pattern: /\bmexico city\b/, name: "Mexico City", lon: -99.1332, lat: 19.4326 },
    { pattern: /\bbuenos aires\b/, name: "Buenos Aires", lon: -58.3816, lat: -34.6037 },
    { pattern: /\bcape town\b/, name: "Cape Town", lon: 18.4241, lat: -33.9249 },
    { pattern: /\breykjavik\b/, name: "Reykjavik", lon: -21.9426, lat: 64.1466 },
    { pattern: /\bsantiago\b/, name: "Santiago", lon: -70.6693, lat: -33.4489 },
    { pattern: /\blondon\b/, name: "London", lon: -0.1276, lat: 51.5072 },
    { pattern: /\bparis\b/, name: "Paris", lon: 2.3522, lat: 48.8566 },
    { pattern: /\btokyo\b/, name: "Tokyo", lon: 139.6917, lat: 35.6895 },
    { pattern: /\bsydney\b/, name: "Sydney", lon: 151.2093, lat: -33.8688 },
    { pattern: /\bcairo\b/, name: "Cairo", lon: 31.2357, lat: 30.0444 },
    { pattern: /\brio de janeiro\b/, name: "Rio de Janeiro", lon: -43.1729, lat: -22.9068 },
    { pattern: /\bnairobi\b/, name: "Nairobi", lon: 36.8219, lat: -1.2921 },
    { pattern: /\bmumbai\b/, name: "Mumbai", lon: 72.8777, lat: 19.076 },
    { pattern: /\bsingapore\b/, name: "Singapore", lon: 103.8198, lat: 1.3521 },
    { pattern: /\brome\b/, name: "Rome", lon: 12.4964, lat: 41.9028 },
    { pattern: /\bbeijing\b/, name: "Beijing", lon: 116.4074, lat: 39.9042 },
    { pattern: /\bseoul\b/, name: "Seoul", lon: 126.978, lat: 37.5665 },
    { pattern: /\bmoscow\b/, name: "Moscow", lon: 37.6173, lat: 55.7558 },
    { pattern: /\btoronto\b/, name: "Toronto", lon: -79.3832, lat: 43.6532 },
    { pattern: /\bvancouver\b/, name: "Vancouver", lon: -123.1207, lat: 49.2827 },
    { pattern: /\bhonolulu\b/, name: "Honolulu", lon: -157.8583, lat: 21.3099 },
    { pattern: /\bdelhi\b/, name: "Delhi", lon: 77.209, lat: 28.6139 },
    { pattern: /\bdubai\b/, name: "Dubai", lon: 55.2708, lat: 25.2048 },
    { pattern: /\bistanbul\b/, name: "Istanbul", lon: 28.9784, lat: 41.0082 },
    { pattern: /\bbangkok\b/, name: "Bangkok", lon: 100.5018, lat: 13.7563 },
    { pattern: /\bjakarta\b/, name: "Jakarta", lon: 106.8456, lat: -6.2088 },
    { pattern: /\blima\b/, name: "Lima", lon: -77.0428, lat: -12.0464 },
    { pattern: /\bauckland\b/, name: "Auckland", lon: 174.7633, lat: -36.8485 },
    { pattern: /\bantarctica\b/, name: "Antarctica", lon: 0, lat: -82, type: "Continent" }
  ];
  const $ = (selector) => document.querySelector(selector);
  const canvas = $("#worldCanvas");
  const ctx = canvas.getContext("2d");
  const earthImage = new Image();
  let earthCanvas = document.createElement("canvas");
  let earthContext = earthCanvas.getContext("2d", { willReadFrequently: true });
  let earthPixels = null;
  let earthImageData = null;
  let textureWidth = 0;
  let textureHeight = 0;
  earthImage.onload = () => {
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = earthImage.naturalWidth;
    textureCanvas.height = earthImage.naturalHeight;
    const textureContext = textureCanvas.getContext("2d", { willReadFrequently: true });
    if (!textureContext) {
      console.error("Could not prepare the local Earth texture.");
      return;
    }
    textureContext.drawImage(earthImage, 0, 0);
    earthPixels = textureContext.getImageData(0, 0, textureCanvas.width, textureCanvas.height).data;
    textureWidth = textureCanvas.width;
    textureHeight = textureCanvas.height;
    drawWorld();
  };
  earthImage.onerror = () => console.error("The bundled NASA Earth texture could not be loaded.");
  earthImage.src = "assets/earth-blue-marble.png";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saved = readSavedWorld();
  let world = saved || createWorld("A quiet town with a garden and curious neighbors.");
  let selected = null;
  let activeTab = "locations";
  let view = { yaw: 0.38, pitch: -0.08, zoom: 1, paused: false };
  let dragging = false;
  let dragMoved = false;
  let previousPointer = null;
  let pointerPosition = null;
  const activePointers = new Map();
  let pinchDistance = null;
  let lastFrame = 0;
  let toastTimer;
  let saveTimer;
  let lastDrawnMarkers = [];
  let undoStack = [];

  function readSavedWorld() {
    try {
      const raw = localStorage.getItem("worldweaver.savedWorld");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.locations) || !Array.isArray(parsed.characters) || !Array.isArray(parsed.events)) return null;
      parsed.objects ||= [];
      parsed.connections ||= [];
      parsed.rules ||= [];
      parsed.lastDialogue ||= [];
      parsed.changes ||= [];
      parsed.lastEvent ||= parsed.events[0] || null;
      parsed.locations.forEach((place) => { place.isFictional ??= true; });
      return parsed;
    } catch (error) {
      console.warn("Could not read the saved world.", error);
      return null;
    }
  }

  function makeWorld(name, description, mood, kind) {
    const palettes = {
      sky: { ocean: "#294b78", land: "#73a8ad", land2: "#b1d1c6", atmosphere: "#82c8f2", bg: "#142d50", accent: "#f1d69b" },
      candy: { ocean: "#624983", land: "#f28fae", land2: "#f5d781", atmosphere: "#efa8de", bg: "#442b68", accent: "#adf0d7" },
      ocean: { ocean: "#075875", land: "#42b7a4", land2: "#b2d8a2", atmosphere: "#55dfdf", bg: "#102e55", accent: "#ffe59d" },
      forest: { ocean: "#163e47", land: "#3d8861", land2: "#9bc96d", atmosphere: "#8bcf9d", bg: "#132e37", accent: "#e9c47d" },
      space: { ocean: "#17225e", land: "#6354ac", land2: "#7ed3c7", atmosphere: "#a193ff", bg: "#151339", accent: "#f0d08a" },
      fantasy: { ocean: "#28477a", land: "#538e69", land2: "#b9a764", atmosphere: "#86bdec", bg: "#1d3154", accent: "#f4d393" },
      default: { ocean: "#1d5273", land: "#558b70", land2: "#b7ba75", atmosphere: "#8cbdea", bg: "#152b4a", accent: "#f2d594" }
    };
    const world = {
      id: `world-${Date.now()}`, name, description, mood, kind, day: 1, paused: false,
      palette: { ...(palettes[kind] || palettes.default) },
      locations: [], characters: [], rules: [], events: [], connections: [], objects: [],
      changes: [], lastDialogue: [], lastEvent: null
    };
    return world;
  }

  function hashText(text) {
    let hash = 2166136261;
    for (const char of text.toLowerCase()) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }
  function seeded(seed) {
    let n = seed >>> 0;
    return () => {
      n = (n * 1664525 + 1013904223) >>> 0;
      return n / 4294967296;
    };
  }
  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "wonder";
  }
  function loc(name, type, description, lon, lat, icon) {
    return { id: slug(name), name, type, description, lon, lat, icon, isFictional: true };
  }
  function addRealLocation(target, place) {
    const existing = target.locations.find((item) => item.name.toLowerCase() === place.name.toLowerCase());
    if (existing?.isFictional === false) return;
    const location = loc(place.name, place.type || "City", "Real-world location, placed at its approximate geographic coordinates.", place.lon, place.lat, "⌂");
    location.isFictional = false;
    if (existing) {
      Object.assign(existing, location);
      return;
    }
    target.locations.push(location);
  }

  function createWorld(prompt) {
    const text = prompt.trim();
    const lower = text.toLowerCase();
    const seed = hashText(text);
    const random = seeded(seed);
    const namedRealPlaces = realPlaces.filter((place) => place.pattern.test(lower));
    const realMapPrompt = namedRealPlaces.length > 0 && /\b(earth|real world|world map|map showing)\b/.test(lower);
    let kind = "default";
    if (/candy|sweet|chocolate|sugar|dessert/.test(lower)) kind = "candy";
    else if (/underwater|ocean|sea|submarine|reef|aquatic/.test(lower)) kind = "ocean";
    else if (/forest|tree|woodland|grove|woods/.test(lower)) kind = "forest";
    else if (/space|station|planet|galaxy|star|moon|cosmic|orbit/.test(lower)) kind = "space";
    else if (/floating|cloud|airship|sky/.test(lower)) kind = "sky";
    else if (/magic|dragon|wizard|fantasy|castle|fairy/.test(lower)) kind = "fantasy";

    const name = chooseWorldName(text, kind, random);
    const description = text.replace(/[.!?]\s*$/, "");
    const world = makeWorld(name, description, `${kind === "default" ? "A world" : `A ${kind} world`} shaped by your imagination`, kind);
    const has = (pattern) => pattern.test(lower);
    const set = (places) => places.forEach((place) => world.locations.push(place));

    if (kind === "sky") {
      set([
        loc("Cloudrest", "City", "A welcoming city suspended above a sea of clouds.", -35, 18, "⌂"),
        loc("The Windward Docks", "Harbor", "Airships drift in and out on the high-altitude breeze.", 42, 8, "✣"),
        loc("Sunbeam Market", "Market", "Bright stalls trade maps, fruit, and stories from far away.", 105, -24, "◇"),
        loc("Whispering Updraft", "Landmark", "A warm current lifts anyone who steps into its slow spiral.", -126, -17, "✧")
      ]);
      world.rules.push("The air currents gently carry floating islands along familiar paths.", "Airships travel safely when their lanterns are lit.");
    } else if (kind === "candy") {
      set([
        loc("Gumdrop Square", "Town square", "The soft-pink heart of town, dotted with lollipop trees.", -28, 12, "⌂"),
        loc("The Sugarglass Bakery", "Bakery", "Warm cinnamon clouds curl from its striped chimneys.", 48, 15, "◇"),
        loc("Peppermint Grove", "Forest", "Minty trees chime softly whenever a breeze passes through.", 116, -25, "♧"),
        loc("Jellybean Bridge", "Landmark", "A rainbow arch spans the sparkling syrup stream.", -122, -18, "⌁")
      ]);
      world.rules.push("Candy buildings grow a little sweeter when neighbors share a treat.", "The syrup stream flows slowly and is safe to cross at Jellybean Bridge.");
    } else if (kind === "ocean") {
      set([
        loc("Tideglass Station", "Research station", "A bright underwater hub with friendly robot helpers.", -22, 14, "⌂"),
        loc("Lullaby Reef", "Reef", "Coral gardens glow softly with the passing tides.", 56, 9, "♧"),
        loc("The Kelp Library", "Library", "Waterproof story shells are carefully shelved among swaying kelp.", 125, -27, "▤"),
        loc("Bluecurrent Trench", "Landmark", "A deep blue lookout where gentle currents carry messages.", -128, -16, "✧")
      ]);
      world.rules.push("Friendly robots help residents explore safely beneath the waves.", "The currents carry small messages between nearby places.");
    } else if (kind === "forest") {
      set([
        loc("Sunfollow Clearing", "Forest glade", "A quiet clearing where the trees turn their leaves toward the sun.", -28, 13, "♧"),
        loc("Mosslight Village", "Village", "Cozy homes nest between roots and soft cushions of moss.", 55, 11, "⌂"),
        loc("The Old Oak", "Landmark", "A thoughtful ancient tree remembers the forest's oldest stories.", 122, -23, "♧"),
        loc("Fernpool", "Lake", "A clear pool reflects the shifting canopy overhead.", -128, -18, "◉")
      ]);
      world.rules.push("The trees slowly turn to follow the sun, making new shady paths.", "Forest paths are easiest to find when the evening insects begin to glow.");
    } else if (kind === "space") {
      set([
        loc("Wayfinder Station", "Space station", "A lively orbital home for curious explorers and helpful robots.", -35, 14, "⌂"),
        loc("The Starling Library", "Library", "A quiet reading room with a window onto distant nebulae.", 39, 18, "▤"),
        loc("Verdant Deck", "Garden", "A small green garden where residents grow fresh herbs in orbit.", 112, -21, "♧"),
        loc("Cometwatch Bay", "Observatory", "Explorers gather here to watch bright visitors cross the sky.", -125, -18, "✧")
      ]);
      world.rules.push("The station's gentle gravity keeps gardens and books safely in place.", "Explorers travel between station decks through marked, pressurized passages.");
    } else if (kind === "fantasy") {
      set([
        loc("Moonfern Village", "Village", "A lantern-lit village tucked into a sheltered green valley.", -31, 14, "⌂"),
        loc("The Amber Tower", "Landmark", "An old tower glimmers where the mountain path meets the clouds.", 49, 18, "♜"),
        loc("Murmurwood", "Forest", "The leaves trade quiet secrets whenever the moon rises.", 118, -24, "♧"),
        loc("Silvermere", "Lake", "A calm lake whose surface reflects the stars even by day.", -128, -16, "◉")
      ]);
      world.rules.push("Magic responds best to patient, kind intentions.", "The forest paths gently rearrange, but always lead travelers home.");
    } else {
      set([
        loc("Hearthside", "Town", "A friendly gathering place at the center of this new world.", -28, 14, "⌂"),
        loc("The Faraway Lookout", "Landmark", "A quiet spot to watch the horizon and imagine what lies beyond.", 48, 17, "✧"),
        loc("Silverleaf Gardens", "Garden", "A peaceful garden where neighbors tend plants together.", 116, -24, "♧"),
        loc("Stillwater Lake", "Lake", "A clear lake that mirrors the changing sky.", -128, -17, "◉")
      ]);
      world.rules.push("Neighbors can make new places by sharing an idea and working together.");
    }

    if (realMapPrompt) world.locations = [];
    namedRealPlaces.forEach((place) => addRealLocation(world, place));
    if (has(/library/) && !world.locations.some((place) => /library/i.test(`${place.name} ${place.type}`))) {
      addGeneratedLocation(world, "Library", "Library", "A quiet place full of stories and curious readers.", random);
    }
    if (has(/garden|flowers|plants/) && !world.locations.some((place) => /garden|grove/i.test(`${place.name} ${place.type}`))) {
      addGeneratedLocation(world, "Garden", "Garden", "A peaceful patch where new plants can take root.", random);
    }
    const promptedObjects = [
      [/\bairships?\b/, "Airship", "A sturdy airship ready to carry neighbors between distant places."],
      [/\bbooks?\b/, "Books", "A small collection of stories and useful discoveries."],
      [/\blanterns?\b/, "Lantern", "A softly glowing lantern that makes nearby paths feel welcoming."],
      [/\bcompasses?\b/, "Compass", "A little compass that points toward the next place worth exploring."],
      [/\bboats?\b/, "Boat", "A small boat for peaceful journeys across the water."]
    ];
    promptedObjects.forEach(([pattern, objectName, description]) => {
      if (pattern.test(lower)) addWorldObject(world, objectName, description, random);
    });
    if (has(/robot|robots/)) {
      addCharacter(world, "Pip", "A cheerful little robot who loves helping curious explorers.", ["helpful", "curious"], random);
    } else if (has(/explorer|explorers|traveler|travelers/)) {
      addCharacter(world, "Maya", "A thoughtful explorer who likes finding paths between places.", ["curious", "thoughtful"], random);
    }
    if (world.characters.length === 0) {
      addCharacter(world, "Maya", kind === "forest" ? "A patient gardener who notices every new leaf." : "A curious local who loves discovering the little details.", ["curious", "kind"], random);
      addCharacter(world, "Sam", kind === "space" ? "A careful station keeper with a soft spot for stargazing." : "A cheerful neighbor who enjoys meeting new people.", ["cheerful", "thoughtful"], random);
    } else if (world.characters.length === 1) {
      addCharacter(world, "Sam", "A friendly neighbor who likes sharing discoveries.", ["friendly", "observant"], random);
    }
    world.characters.forEach((person, i) => {
      person.locationId = world.locations[i % world.locations.length].id;
      person.activity = i ? "welcoming a neighbor" : "exploring nearby";
    });
    if (/robot|robots/.test(lower) && kind === "default") world.palette.atmosphere = "#73d9cf";
    if (/purple|violet|lavender/.test(lower)) world.palette.atmosphere = "#ba99f7";
    if (/red|crimson|ember/.test(lower)) world.palette.atmosphere = "#f28d89";
    if (/gold|golden|sunny/.test(lower)) world.palette.atmosphere = "#f0ca82";
    world.events.unshift({ id: cryptoId(), day: 1, title: "A new beginning", text: `${name} takes shape from your idea. The first Worldfolk are finding their way around.`, type: "beginning" });
    world.lastEvent = world.events[0];
    world.changes.push("Created from your description.");
    return world;
  }

  function chooseWorldName(prompt, kind, random) {
    if (/\bearth\b|\breal world\b|\bworld map\b/i.test(prompt)) return "Earth";
    const names = {
      sky: ["Cloudwhistle", "Aeralune", "Driftoria"],
      candy: ["Sugardew", "Bonbon Bay", "Candelle"],
      ocean: ["Pelagia", "Tidehollow", "Bluehaven"],
      forest: ["Verdantide", "Mossmere", "Sylvanreach"],
      space: ["Starhaven", "Orbitide", "Nova Nook"],
      fantasy: ["Evershade", "Moonvale", "Mythmere"],
      default: ["Lumenvale", "Wonderwell", "New Elsewhere"]
    };
    const match = prompt.match(/(?:called|named)\s+([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*)?)/i);
    return match ? match[1] : names[kind][Math.floor(random() * names[kind].length)];
  }
  function cryptoId() {
    return globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  }

  function addGeneratedLocation(target, name, type, description, random, near, coordinates) {
    const actualName = uniqueName(target.locations, name);
    let lon = (random() * 300) - 150;
    let lat = (random() * 90) - 45;
    if (coordinates) {
      lon = coordinates.lon;
      lat = coordinates.lat;
    } else if (near) {
      const anchor = target.locations.find((item) => item.name.toLowerCase().includes(near.toLowerCase()));
      if (anchor) { lon = anchor.lon + 17; lat = anchor.lat + 8; }
    } else if (target.locations.length) {
      const anchor = target.locations[target.locations.length - 1];
      lon = anchor.lon + (random() * 44 - 22);
      lat = anchor.lat + (random() * 24 - 12);
    }
    target.locations.push(loc(actualName, type, description, wrapLon(lon), Math.max(-65, Math.min(65, lat)), iconFor(type)));
    return target.locations[target.locations.length - 1];
  }
  function uniqueName(items, name) {
    let result = name;
    let suffix = 2;
    while (items.some((item) => item.name.toLowerCase() === result.toLowerCase())) result = `${name} ${suffix++}`;
    return result;
  }
  function wrapLon(value) { return ((value + 180) % 360 + 360) % 360 - 180; }
  function iconFor(type) {
    if (/city|town|village|station/.test(type.toLowerCase())) return "⌂";
    if (/forest|garden|grove/.test(type.toLowerCase())) return "♧";
    if (/lake|reef|water/.test(type.toLowerCase())) return "◉";
    if (/library/.test(type.toLowerCase())) return "▤";
    if (/event/.test(type.toLowerCase())) return "✦";
    return "✧";
  }
  function addCharacter(target, name, description, traits, random) {
    const actualName = uniqueName(target.characters, name);
    const place = target.locations[Math.floor(random() * target.locations.length)];
    target.characters.push({
      id: slug(actualName), name: actualName, description, traits, mood: "curious",
      interests: ["exploring", "stories", "meeting neighbors"], locationId: place?.id || target.locations[0]?.id,
      activity: "looking around", routine: "Starts the day by checking in with a neighbor.",
      goal: "Discover something wonderful nearby.", memories: ["Arrived in this world today."], lastDialogue: ""
    });
  }
  function addWorldObject(target, name, description, random, locationId) {
    const actualName = uniqueName(target.objects, name);
    const place = target.locations.find((item) => item.id === locationId) || target.locations[Math.floor(random() * target.locations.length)];
    const item = {
      id: `${slug(actualName)}-${target.objects.length + 1}`,
      name: actualName,
      description,
      locationId: place?.id || null,
      type: "Resource"
    };
    target.objects.push(item);
    return item;
  }
  function findObjectDescription(text) {
    const objects = [
      [/\bairships?\b/, "Airship", "A sturdy airship ready to carry neighbors between distant places."],
      [/\bbooks?\b/, "Books", "A small collection of stories and useful discoveries."],
      [/\blanterns?\b/, "Lantern", "A softly glowing lantern that makes nearby paths feel welcoming."],
      [/\bcompasses?\b/, "Compass", "A little compass that points toward the next place worth exploring."],
      [/\bboats?\b/, "Boat", "A small boat for peaceful journeys across the water."],
      [/\bkeys?\b/, "Key", "A small key whose purpose may be discovered with time."],
      [/\bchair\b/, "Chair", "A comfortable chair for resting and sharing a story."],
      [/\btable\b/, "Table", "A sturdy table where neighbors can gather."],
      [/\bmap\b/, "Map", "A hand-drawn map that helps explorers find their way."]
    ];
    return objects.find(([pattern]) => pattern.test(text))?.slice(1) || null;
  }

  function snapshot() {
    undoStack.push(JSON.stringify(world));
    if (undoStack.length > 8) undoStack.shift();
  }
  function applySentence(sentence) {
    const text = sentence.trim();
    if (!text) return;
    snapshot();
    const lower = text.toLowerCase();
    const random = seeded(hashText(`${world.id}:${text}`));
    let message = "";
    let changed = false;
    const knownPerson = world.characters.find((person) => lower.includes(person.name.toLowerCase()));

    const skyMatch = lower.match(/(?:make|change|turn|set)\s+(?:the\s+)?(?:sky|atmosphere|air)\s+(?:to\s+)?(?:a\s+)?(purple|violet|lavender|pink|blue|green|golden|gold|red|crimson|teal|orange|dark)/);
    if (skyMatch) {
      const colors = { purple: "#ba99f7", violet: "#b298f0", lavender: "#c5a6f4", pink: "#efa5ce", blue: "#82c8f2", green: "#8cdbac", golden: "#f0ca82", gold: "#f0ca82", red: "#f28d89", crimson: "#e97984", teal: "#73d9cf", orange: "#efa574", dark: "#57618c" };
      world.palette.atmosphere = colors[skyMatch[1]];
      message = `The sky now glows ${skyMatch[1]}.`;
      changed = true;
    } else if (knownPerson && /likes?|loves?|enjoys?|interested in/.test(lower)) {
      const interest = text.replace(new RegExp(`^.*?${escapeRegExp(knownPerson.name)}\\s+(?:likes?|loves?|enjoys?|is interested in)\\s+`, "i"), "").replace(/[.!?]$/, "").trim();
      if (interest) {
        knownPerson.interests = [...new Set([...knownPerson.interests, interest])];
        knownPerson.memories.unshift(`Learned that ${knownPerson.name} likes ${interest}.`);
        message = `${knownPerson.name} now likes ${interest}.`;
        changed = true;
      }
    } else if (knownPerson && /visits?|goes to|walks to|travels to/.test(lower)) {
      const target = world.locations.find((place) => lower.includes(place.name.toLowerCase()));
      if (target) {
        knownPerson.routine = text;
        knownPerson.locationId = target.id;
        knownPerson.activity = `heading to ${target.name}`;
        message = `${knownPerson.name}'s routine now includes ${target.name}.`;
        changed = true;
      }
    } else if (/connect|route|path between|road between|bridge between/.test(lower)) {
      const placeMatches = world.locations.filter((place) => lower.includes(place.name.toLowerCase()));
      if (placeMatches.length >= 2) {
        const [from, to] = placeMatches;
        const kind = /trade/.test(lower) ? "trade" : /message/.test(lower) ? "message" : "travel";
        world.connections = world.connections.filter((edge) => !(edge.from === from.id && edge.to === to.id));
        world.connections.push({ id: cryptoId(), from: from.id, to: to.id, kind });
        message = `A ${kind} route now connects ${from.name} and ${to.name}.`;
        changed = true;
      }
    } else if (/(?:remove|erase|clear|destroy|take away)\s+/i.test(text)) {
      const target = text.replace(/^(?:please\s+)?(?:remove|erase|clear|destroy|take away)\s+/i, "").replace(/^(?:the|a|an)\s+/i, "").replace(/[.!?]$/, "").trim();
      const place = world.locations.find((item) => item.name.toLowerCase().includes(target.toLowerCase()) || target.toLowerCase().includes(item.name.toLowerCase()));
      const person = world.characters.find((item) => item.name.toLowerCase() === target.toLowerCase());
      if (place) {
        world.locations = world.locations.filter((item) => item.id !== place.id);
        world.connections = world.connections.filter((edge) => edge.from !== place.id && edge.to !== place.id);
        world.characters.forEach((character) => {
          if (character.locationId === place.id) character.locationId = world.locations[0]?.id || null;
        });
        world.objects.forEach((object) => {
          if (object.locationId === place.id) object.locationId = world.locations[0]?.id || null;
        });
        message = `${place.name} has been removed. Other places are still here.`;
        changed = true;
      } else if (person) {
        world.characters = world.characters.filter((item) => item.id !== person.id);
        message = `${person.name} has left this world.`;
        changed = true;
      } else {
        const object = world.objects.find((item) => item.name.toLowerCase() === target.toLowerCase());
        if (object) {
          world.objects = world.objects.filter((item) => item.id !== object.id);
          message = `${object.name} has been removed.`;
          changed = true;
        } else {
          undoStack.pop();
          feedback(`I couldn't find “${target}” to remove. Try using its name from the list.`);
          return;
        }
      }
    } else if (/add|build|create|make|plant|open|put|place/.test(lower)) {
      if (/robot|person|friend|resident|explorer|character/.test(lower)) {
        const name = extractName(text) || (lower.includes("robot") ? "Pip" : uniqueName(world.characters, "Ari"));
        addCharacter(world, name, text, ["friendly", "curious"], random);
        message = `${name} has joined the Worldfolk. ${text}`;
      } else if (findObjectDescription(lower)) {
        const [name, description] = findObjectDescription(lower);
        const targetPlace = world.locations.find((place) => lower.includes(place.name.toLowerCase()));
        const object = addWorldObject(world, name, description, random, targetPlace?.id);
        message = `${object.name} has been added${targetPlace ? ` at ${targetPlace.name}` : ""}.`;
      } else {
        const namedReal = realPlaces.find((place) => place.pattern.test(lower));
        const remainder = namedReal ? lower.replace(namedReal.pattern, "").replace(/^(?:please\s+)?(?:add|include|create|place|mark|put|visit|build)\s+/, "").replace(/\b(?:in|at|near|around|the|a|an)\b/g, "").trim() : "";
        const explicitPlaceType = /\b(library|garden|forest|bridge|village|city|town|tower|market|station|cafe|school|observatory|lake|reef|harbor|bakery|park|path|dock|greenhouse|museum)\b/.test(remainder);
        if (namedReal && !explicitPlaceType) {
          addRealLocation(world, namedReal);
          message = `${namedReal.name} was added at its real-world coordinates.`;
        } else {
          if (namedReal) addRealLocation(world, namedReal);
          const place = extractPlaceName(text);
          const type = inferType(place, text);
          const near = text.match(/(?:beside|near|next to|by)\s+(?:the\s+)?([\w'-]+(?:\s+[\w'-]+)?)/i)?.[1];
          const coordinates = namedReal ? { lon: namedReal.lon + 1.5, lat: namedReal.lat + 1.5 } : undefined;
          const created = addGeneratedLocation(world, place, type, describePlace(place, type, text), random, near, coordinates);
          const prior = world.locations.find((item) => near && item.id !== created.id && item.name.toLowerCase().includes(near.toLowerCase()));
          if (prior) {
            world.connections.push({ id: cryptoId(), from: created.id, to: prior.id, kind: "travel" });
            message = `${created.name} is ready beside ${prior.name}. A path links them.`;
          } else message = `${created.name} is now part of your world. ${text}`;
        }
      }
      changed = true;
    } else if (knownPerson && /routine|each morning|every morning|every day|goal|wants to/.test(lower)) {
      knownPerson.routine = text;
      message = `${knownPerson.name}'s routine has been updated.`;
      changed = true;
    } else {
      world.rules.push(text.replace(/[.!?]$/, "."));
      message = `I understood that as a new world rule: “${text}”`;
      changed = true;
    }

    if (!changed) { undoStack.pop(); return; }
    world.changes.unshift(message);
    world.changes = world.changes.slice(0, 8);
    world.events.unshift({ id: cryptoId(), day: world.day, title: "Your world changed", text: message, type: "change", createdAt: Date.now(), locationId: world.locations[world.day % world.locations.length]?.id });
    world.lastEvent = world.events[0];
    if (knownPerson && changed) knownPerson.memories.unshift(message);
    world.events = world.events.slice(0, 24);
    feedback(message, true);
    render();
    scheduleSave();
  }
  function extractName(text) {
    const named = text.match(/\b(?:named|called)\s+([A-Z][\w'-]*)/i);
    if (named) return named[1];
    return "";
  }
  function extractPlaceName(text) {
    const match = text.match(/\b(?:a|an|the)?\s*(library|garden|forest|bridge|village|city|town|tower|market|station|cafe|café|school|observatory|lake|reef|harbor|harbour|bakery|park|path|dock|greenhouse|museum)\b/i);
    const word = match?.[1] || text.replace(/^(?:please\s+)?(?:add|build|create|make|plant|open|put|place)\s+/i, "").replace(/^(?:a|an|the)\s+/i, "").split(/\s+(?:beside|near|next to|by|in|at|with)\s+/i)[0].replace(/[.!?]$/, "");
    return word ? word[0].toUpperCase() + word.slice(1) : "New Place";
  }
  function inferType(name, sentence) {
    const value = `${name} ${sentence}`.toLowerCase();
    for (const [pattern, type] of [[/library/, "Library"], [/garden|plant|flowers/, "Garden"], [/forest|grove|woods/, "Forest"], [/bridge|path|road/, "Path"], [/village/, "Village"], [/city/, "City"], [/town/, "Town"], [/tower|landmark/, "Landmark"], [/market/, "Market"], [/station/, "Station"], [/cafe|café|bakery/, "Gathering place"], [/school/, "School"], [/lake|pond/, "Lake"], [/reef/, "Reef"], [/harbou?r|dock/, "Harbor"], [/museum|observatory/, "Landmark"], [/park|greenhouse/, "Garden"]]) if (pattern.test(value)) return type;
    return "Place";
  }
  function describePlace(name, type, prompt) {
    const purpose = {
      Library: "A cozy place to read, learn, and share stories.",
      Garden: "A peaceful green space where neighbors help things grow.",
      Forest: "A new patch of wild green to wander and explore.",
      Path: "A welcoming route that makes nearby places easier to reach.",
      Lake: "A calm place where the sky and landscape meet.",
      default: "A new place, shaped by your idea and ready to explore."
    };
    const base = purpose[type] || purpose.default;
    return prompt.toLowerCase().includes("beside") || prompt.toLowerCase().includes("near") ? `${base} It sits close to a place you already know.` : base;
  }
  function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function advanceDay() {
    if (world.paused) { showToast("Time is paused. Resume the world to advance the day."); return; }
    snapshot();
    world.day += 1;
    const events = eventChoices();
    const choice = events[(world.day + hashText(world.name)) % events.length];
    const event = { id: cryptoId(), day: world.day, title: choice.title, text: choice.text, type: "day", createdAt: Date.now(), locationId: world.locations[(world.day + hashText(world.name)) % Math.max(1, world.locations.length)]?.id };
    world.events.unshift(event);
    world.events = world.events.slice(0, 24);
    world.lastEvent = event;
    world.characters.forEach((person, index) => {
      const places = world.locations;
      if (places.length > 1 && (world.day + index) % 2 === 0) {
        const current = places.findIndex((place) => place.id === person.locationId);
        const next = places[(current + 1 + index) % places.length];
        person.locationId = next.id;
        person.activity = ["visiting a neighbor", "exploring a new path", "taking a quiet break"][world.day % 3];
      } else person.activity = ["tending to a favorite place", "sharing a discovery", "enjoying the day"][world.day % 3];
      person.memories.unshift(`${choice.short} (Day ${world.day})`);
      person.memories = person.memories.slice(0, 4);
    });
    maybeConversation(choice);
    world.changes.unshift(`Day ${world.day}: ${choice.short}`);
    render();
    showToast(`Day ${world.day}: ${choice.title}`);
    scheduleSave();
  }
  function eventChoices() {
    if (world.kind === "sky") return [
      { title: "A gentle tailwind", text: "A steady breeze makes airship travel between the docks and Cloudrest especially smooth.", short: "A gentle tailwind helped an airship arrive." },
      { title: "Cloud gardens bloom", text: "Tiny blossoms open along the sheltered balconies, and neighbors stop to admire them.", short: "Balcony flowers bloomed." },
      { title: "A traveler arrives", text: "An airship arrives with a hand-drawn map of a place beyond the cloudbank.", short: "A traveler brought a curious map." }
    ];
    if (world.kind === "ocean") return [
      { title: "A tidepool discovery", text: "A friendly robot spotted a trail of glowing shells near the reef and shared the news at the station.", short: "A robot found glowing shells near the reef." },
      { title: "The current carries a note", text: "A folded message drifts from Tideglass Station toward the Kelp Library.", short: "A message drifted toward the library." },
      { title: "Reef colors shimmer", text: "The reef glows with a new pattern as the gentle current passes through.", short: "The reef shimmered in a new pattern." }
    ];
    if (world.kind === "forest") return [
      { title: "A sunny clearing", text: "The trees turn toward the morning light, opening a sunny patch beside the village.", short: "The trees opened a sunny clearing." },
      { title: "Soft forest rain", text: "A short, gentle rain refreshes the moss and fills Fernpool, so the forest paths smell sweet and green.", short: "Gentle rain refreshed Fernpool." },
      { title: "A new birdsong", text: "A small bird sings from the Old Oak, and neighbors pause to listen.", short: "A bird sang from the Old Oak." }
    ];
    if (world.kind === "space") return [
      { title: "Garden check-in", text: "The station gardeners share fresh herbs with the library crew after a calm morning orbit.", short: "Gardeners shared fresh herbs." },
      { title: "A distant signal", text: "A gentle pulse of light appears beyond Cometwatch Bay; the explorers note it for later.", short: "Explorers noticed a distant signal." },
      { title: "A quiet orbit", text: "The station passes through a clear stretch of space, giving everyone a lovely view of the stars.", short: "The station enjoyed a clear orbit." }
    ];
    if (world.kind === "candy") return [
      { title: "A sweet little festival", text: "The neighbors decorate Gumdrop Square and share warm treats from the bakery.", short: "Neighbors shared treats in the square." },
      { title: "Minty breeze", text: "A cool breeze from Peppermint Grove sends a soft, refreshing scent across town.", short: "A minty breeze crossed town." },
      { title: "Bridge of color", text: "Jellybean Bridge catches the morning light and gleams in every color.", short: "Jellybean Bridge caught the light." }
    ];
    if (world.kind === "fantasy") return [
      { title: "A tower glimmer", text: "The Amber Tower catches the light, and a curious glow reflects in Silvermere.", short: "The Amber Tower glimmered." },
      { title: "A helpful forest path", text: "Murmurwood's winding trail gently leads a neighbor back toward Moonfern Village.", short: "A forest path led a neighbor home." },
      { title: "Lantern evening", text: "The village lanterns glow warmly as neighbors gather to swap stories.", short: "Neighbors gathered beneath the lanterns." }
    ];
    return [
      { title: "A neighborly moment", text: "A few neighbors meet at Hearthside and share something they noticed on their walk.", short: "Neighbors shared a discovery." },
      { title: "A bright morning", text: "The sky clears above Stillwater Lake, revealing a new reflection on the water.", short: "The lake reflected a clear sky." },
      { title: "A small discovery", text: "Someone finds an unusual pebble near the Faraway Lookout and leaves it for others to see.", short: "A curious pebble appeared at the lookout." }
    ];
  }
  function maybeConversation(event) {
    if (world.characters.length < 2) return;
    const [speaker, listener] = world.characters;
    const candidates = [
      { topic: "event", text: `${event.title.toLowerCase()}! Did you see?` },
      { topic: "interest", text: `I was thinking about ${speaker.interests[0]}. We should explore more together.` },
      { topic: "place", text: `I found a lovely spot at ${world.locations.find((item) => item.id === speaker.locationId)?.name || "the village"}.` }
    ].filter((line) => line.text !== speaker.lastDialogue && line.topic);
    const line = candidates[(world.day + hashText(speaker.name)) % candidates.length];
    const replies = [
      `I did! I'm glad you told me, ${speaker.name}.`,
      `That sounds lovely. Maybe we can visit together.`,
      `I noticed it too. This place always has something new.`
    ];
    const reply = replies[(world.day + hashText(listener.name)) % replies.length];
    speaker.lastDialogue = line.text;
    world.lastDialogue.push({ speaker: speaker.name, text: line.text, listener: listener.name }, { speaker: listener.name, text: reply, listener: speaker.name });
    world.lastDialogue = world.lastDialogue.slice(-6);
  }

  function togglePause() {
    world.paused = !world.paused;
    $("#pauseButton").setAttribute("aria-pressed", String(world.paused));
    $("#pauseButton").setAttribute("aria-label", world.paused ? "Resume world time" : "Pause world time");
    $("#pauseButton").textContent = world.paused ? "▶" : "Ⅱ";
    $("#pauseButton").title = world.paused ? "Resume world time" : "Pause world time";
    $("#advanceButton").disabled = world.paused;
    $("#advanceButton").title = world.paused ? "Resume time before advancing" : "Advance one day";
    syncRotationControl();
    render();
    scheduleSave();
    showToast(world.paused ? "Time paused. Take your time exploring." : "Time is moving again.");
  }

  function render() {
    $("#worldName").textContent = world.name;
    $("#worldDescription").textContent = world.description;
    $("#worldMood").textContent = world.mood.toUpperCase();
    $("#dayPill").textContent = `Day ${world.day}`;
    $("#folkCount").textContent = `${world.characters.length} ${world.characters.length === 1 ? "resident" : "residents"}`;
    $("#latestEventTitle").textContent = world.lastEvent?.title || "A new beginning";
    $("#latestEventText").textContent = world.lastEvent?.text || "Your world is waiting to be explored.";
    $("#mapCaption").textContent = world.kind === "space" ? "A tiny world among the stars" : `${world.locations.length} places to discover`;
    $("#pauseButton").setAttribute("aria-pressed", String(world.paused));
    $("#pauseButton").setAttribute("aria-label", world.paused ? "Resume world time" : "Pause world time");
    $("#pauseButton").textContent = world.paused ? "▶" : "Ⅱ";
    $("#pauseButton").title = world.paused ? "Resume world time" : "Pause world time";
    $("#advanceButton").disabled = world.paused;
    $("#advanceButton").title = world.paused ? "Resume time before advancing" : "Advance one day";
    syncRotationControl();
    renderTabs();
    renderConversation();
    updateSelection();
    drawWorld();
  }
  function renderTabs() {
    const panel = $("#tabPanel");
    panel.innerHTML = "";
    const intro = document.createElement("p");
    intro.className = "list-intro";
    const list = document.createElement("div");
    const extraPanelContent = [];
    if (activeTab === "locations") {
      intro.textContent = `${world.locations.length} places in ${world.name}. Select one to focus the globe.`;
      list.className = "location-list";
      if (world.locations.length === 0) list.innerHTML = '<p class="empty-note">No places yet. Add one with a sentence.</p>';
      world.locations.forEach((place) => {
        const button = document.createElement("button");
        button.className = `location-item${selected?.id === place.id ? " selected" : ""}`;
        button.type = "button";
        const originLabel = place.isFictional === false ? "Real location" : "Fictional";
        button.innerHTML = `<span class="place-icon" aria-hidden="true">${escapeHtml(place.icon || iconFor(place.type))}</span><span class="list-item-copy"><strong>${escapeHtml(place.name)}</strong><small>${originLabel} · ${escapeHtml(place.type)}</small></span><span class="item-arrow" aria-hidden="true">›</span>`;
        button.addEventListener("click", () => selectItem(place, "location", true));
        list.append(button);
      });
      if (world.objects.length) {
        const objectHeading = document.createElement("p");
        objectHeading.className = "list-intro object-heading";
        objectHeading.textContent = `Objects in ${world.name}`;
        extraPanelContent.push(objectHeading);
        const objects = document.createElement("div");
        objects.className = "location-list";
        world.objects.forEach((object) => {
          const button = document.createElement("button");
          const place = world.locations.find((item) => item.id === object.locationId);
          button.className = `object-item${selected?.id === object.id ? " selected" : ""}`;
          button.type = "button";
          button.innerHTML = `<span class="place-icon object-icon" aria-hidden="true">◈</span><span class="list-item-copy"><strong>${escapeHtml(object.name)}</strong><small>${escapeHtml(place?.name || "Unplaced object")}</small></span><span class="item-arrow" aria-hidden="true">›</span>`;
          button.addEventListener("click", () => selectItem(object, "object", true));
          objects.append(button);
        });
        extraPanelContent.push(objects);
      }
    } else if (activeTab === "characters") {
      intro.textContent = "The Worldfolk have routines, interests, and stories of their own.";
      list.className = "character-list";
      if (world.characters.length === 0) list.innerHTML = '<p class="empty-note">Your world is quiet for now. Add a person or friendly robot.</p>';
      world.characters.forEach((person) => {
        const place = world.locations.find((item) => item.id === person.locationId);
        const button = document.createElement("button");
        button.className = `character-item${selected?.id === person.id ? " selected" : ""}`;
        button.type = "button";
        button.innerHTML = `<span class="person-avatar" aria-hidden="true">☻</span><span class="list-item-copy"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.activity)} · ${escapeHtml(place?.name || "wandering")}</small></span><span class="item-arrow" aria-hidden="true">›</span>`;
        button.addEventListener("click", () => selectItem(person, "character", true));
        list.append(button);
      });
    } else if (activeTab === "rules") {
      intro.textContent = "The little truths that make this world feel like itself.";
      list.className = "rules-list";
      if (!world.rules.length) list.innerHTML = '<li>No rules yet. Teach the world how it works.</li>';
      world.rules.forEach((rule) => {
        const item = document.createElement("li");
        item.textContent = rule;
        list.append(item);
      });
    } else {
      intro.textContent = "A short history of what has been happening.";
      list.className = "events-list";
      if (!world.events.length) list.innerHTML = '<p class="empty-note">The story is just beginning.</p>';
      world.events.forEach((event) => {
        const row = document.createElement("div");
        row.className = "event-row";
        row.innerHTML = `<strong>${escapeHtml(event.title)}</strong><p>${escapeHtml(event.text)}</p><small>DAY ${event.day}</small>`;
        list.append(row);
      });
    }
    panel.append(intro, list, ...extraPanelContent);
    document.querySelectorAll(".tab-button").forEach((button) => {
      const active = button.dataset.tab === activeTab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `tab-${activeTab}`);
  }
  function renderConversation() {
    const container = $("#conversation");
    container.innerHTML = "";
    const lines = world.lastDialogue.slice(-2);
    if (!lines.length) {
      container.innerHTML = '<p class="empty-note">As the days pass, the Worldfolk will share little moments with each other.</p>';
      return;
    }
    lines.forEach((line) => {
      const bubble = document.createElement("div");
      bubble.className = "speech";
      bubble.innerHTML = `<strong>${escapeHtml(line.speaker)} <span aria-label="speaking to">→</span> ${escapeHtml(line.listener)}</strong><br>${escapeHtml(line.text)}`;
      container.append(bubble);
    });
  }
  function updateSelection() {
    const item = selected && findItem(selected.id);
    if (!item) {
      selected = null;
      $("#selectedType").textContent = "WORLD OVERVIEW";
      $("#selectedName").textContent = "Every story starts somewhere";
      $("#selectedDescription").textContent = "Choose a marker to discover what’s there.";
      $("#selectedIcon").textContent = "◎";
      $("#detailGlyph").textContent = "⌖";
      $("#detailCategory").textContent = "WORLD GUIDE";
      $("#detailTitle").textContent = "Take a closer look";
      $("#detailBody").textContent = "Select a place or Worldfolk to learn more about their corner of the world.";
      $("#detailExtra").innerHTML = `<span class="trait-chip">${world.locations.length} places</span><span class="trait-chip">${world.objects.length} objects</span><span class="trait-chip">${world.characters.length} Worldfolk</span><span class="trait-chip">Day ${world.day}</span>`;
      return;
    }
    if (selected.type === "location") {
      $("#selectedType").textContent = item.isFictional === false ? "REAL-WORLD LOCATION" : "FICTIONAL PLACE";
      $("#selectedName").textContent = item.name;
      $("#selectedDescription").textContent = item.description;
      $("#selectedIcon").textContent = item.icon || iconFor(item.type);
      $("#detailGlyph").textContent = item.icon || "⌖";
      $("#detailCategory").textContent = item.isFictional === false ? "REAL-WORLD LOCATION" : "FICTIONAL PLACE";
      $("#detailTitle").textContent = item.name;
      $("#detailBody").textContent = item.description;
      const nearby = world.connections.filter((edge) => edge.from === item.id || edge.to === item.id).length;
      const originChip = item.isFictional === false ? "Real coordinates" : "Fictional place";
      $("#detailExtra").innerHTML = `<span class="trait-chip">${originChip}</span><span class="trait-chip">${escapeHtml(item.type)}</span>${nearby ? `<span class="trait-chip">${nearby} connected ${nearby === 1 ? "route" : "routes"}</span>` : ""}`;
    } else if (selected.type === "character") {
      const location = world.locations.find((place) => place.id === item.locationId);
      $("#selectedType").textContent = "WORLDFOLK";
      $("#selectedName").textContent = item.name;
      $("#selectedDescription").textContent = `${item.activity} at ${location?.name || "an unknown place"}.`;
      $("#selectedIcon").textContent = "☻";
      $("#detailGlyph").textContent = "☻";
      $("#detailCategory").textContent = "WORLDFOLK PROFILE";
      $("#detailTitle").textContent = item.name;
      $("#detailBody").textContent = `${item.description} ${item.name} is feeling ${item.mood}, currently ${item.activity}, and hopes to ${item.goal.toLowerCase()}`;
      $("#detailExtra").innerHTML = [...item.traits, `Mood: ${item.mood}`, `At: ${location?.name || "wandering"}`, ...item.interests.slice(0, 2)].map((trait) => `<span class="trait-chip">${escapeHtml(trait)}</span>`).join("");
    } else {
      const location = world.locations.find((place) => place.id === item.locationId);
      $("#selectedType").textContent = "WORLD OBJECT";
      $("#selectedName").textContent = item.name;
      $("#selectedDescription").textContent = `${item.description}${location ? ` It is at ${location.name}.` : ""}`;
      $("#selectedIcon").textContent = "◈";
      $("#detailGlyph").textContent = "◈";
      $("#detailCategory").textContent = "OBJECT GUIDE";
      $("#detailTitle").textContent = item.name;
      $("#detailBody").textContent = `${item.description}${location ? ` It can be found at ${location.name}.` : ""}`;
      $("#detailExtra").innerHTML = `<span class="trait-chip">${escapeHtml(item.type)}</span>${location ? `<span class="trait-chip">At: ${escapeHtml(location.name)}</span>` : ""}`;
    }
  }
  function findItem(id) {
    return world.locations.find((item) => item.id === id) || world.characters.find((item) => item.id === id) || world.objects.find((item) => item.id === id);
  }
  function selectItem(item, type, focus) {
    selected = { id: item.id, type };
    view.paused = true;
    if (type === "location" || type === "object") activeTab = "locations";
    if (type === "character") activeTab = "characters";
    if (focus && (type === "location" || type === "object")) {
      const place = type === "object" ? world.locations.find((location) => location.id === item.locationId) : item;
      if (place) {
        view.yaw = -place.lon * Math.PI / 180;
        view.pitch = -place.lat * Math.PI / 180 * .6;
      }
      view.zoom = Math.max(view.zoom, 1.18);
    }
    render();
  }
  function syncRotationControl() {
    const button = $("#rotationButton");
    button.setAttribute("aria-pressed", String(view.paused));
    if (reducedMotion) {
      button.disabled = true;
      button.setAttribute("aria-label", "Planet rotation disabled by reduced-motion setting");
      button.title = "Rotation is off because reduced motion is enabled.";
      return;
    }
    button.setAttribute("aria-label", view.paused ? "Resume planet rotation" : "Pause planet rotation");
    button.title = view.paused ? "Resume rotation" : "Pause rotation";
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * ratio));
    const height = Math.max(1, Math.round(rect.height * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      earthCanvas.width = width;
      earthCanvas.height = height;
      earthContext = earthCanvas.getContext("2d");
      earthImageData = earthContext?.createImageData(width, height) || null;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    drawWorld();
  }
  function project(lon, lat, cx, cy, radius) {
    const L = lon * Math.PI / 180 + view.yaw;
    const P = lat * Math.PI / 180;
    const x0 = Math.cos(P) * Math.sin(L);
    const y0 = Math.sin(P);
    const z0 = Math.cos(P) * Math.cos(L);
    const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    const y = y0 * cp - z0 * sp;
    const z = y0 * sp + z0 * cp;
    return { x: cx + x0 * radius, y: cy - y * radius, z };
  }
  function drawWorld() {
    if (!ctx || !canvas.width || !canvas.height) return;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width, height = rect.height;
    if (!width || !height) return;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const radius = Math.max(70, Math.min(height * .385, width * .31)) * view.zoom;
    const cx = width * .5, cy = height * .53;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.clip();
    if (renderEarthSurface(cx, cy, radius, width, height)) {
      ctx.drawImage(earthCanvas, 0, 0, width, height);
    } else {
      const ocean = ctx.createRadialGradient(cx - radius * .32, cy - radius * .4, radius * .04, cx + radius * .2, cy + radius * .16, radius * 1.18);
      ocean.addColorStop(0, "#4387ad");
      ocean.addColorStop(.66, "#155276");
      ocean.addColorStop(1, "#07172c");
      ctx.fillStyle = ocean;
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();
    }
    drawRoutes(cx, cy, radius);
    ctx.restore();
    ctx.save();
    ctx.shadowColor = "rgba(110, 177, 235, .28)";
    ctx.shadowBlur = 5;
    ctx.strokeStyle = "rgba(151, 202, 244, .72)";
    ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    drawMarkers(cx, cy, radius);
  }
  function renderEarthSurface(cx, cy, radius, width, height) {
    if (!earthPixels || !earthImageData || !earthContext) return false;
    const scaleX = canvas.width / width, scaleY = canvas.height / height;
    const centerX = cx * scaleX, centerY = cy * scaleY, pixelRadius = radius * scaleX;
    const image = earthImageData;
    const output = image.data;
    output.fill(0);
    const left = Math.max(0, Math.floor(centerX - pixelRadius));
    const right = Math.min(canvas.width - 1, Math.ceil(centerX + pixelRadius));
    const top = Math.max(0, Math.floor(centerY - pixelRadius));
    const bottom = Math.min(canvas.height - 1, Math.ceil(centerY + pixelRadius));
    const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    const now = new Date();
    const yearStart = Date.UTC(now.getUTCFullYear(), 0, 0);
    const dayOfYear = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - yearStart) / 86400000);
    const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60;
    const declination = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + dayOfYear) / 365);
    const solarLongitude = (12 - utcHours) * Math.PI / 12;
    const sinDeclination = Math.sin(declination), cosDeclination = Math.cos(declination);
    const nightBrightness = .3, dayBrightness = .7;
    for (let y = top; y <= bottom; y++) {
      const screenY = (centerY - (y + .5)) / pixelRadius;
      for (let x = left; x <= right; x++) {
        const screenX = (x + .5 - centerX) / pixelRadius;
        const depthSquared = 1 - screenX * screenX - screenY * screenY;
        if (depthSquared <= 0) continue;
        const cameraDepth = Math.sqrt(depthSquared);
        const earthY = screenY * cp + cameraDepth * sp;
        const earthZ = cameraDepth * cp - screenY * sp;
        const latitude = Math.asin(Math.max(-1, Math.min(1, earthY)));
        const longitude = Math.atan2(screenX, earthZ) - view.yaw;
        let u = (longitude + Math.PI) / (2 * Math.PI);
        u = ((u % 1) + 1) % 1;
        const v = Math.max(0, Math.min(.999999, (.5 - latitude / Math.PI)));
        const source = (Math.floor(v * textureHeight) * textureWidth + Math.floor(u * textureWidth)) * 4;
        const sunDot = Math.sin(latitude) * sinDeclination + Math.cos(latitude) * cosDeclination * Math.cos(longitude - solarLongitude);
        const terminator = Math.max(0, Math.min(1, (sunDot + .2) / .42));
        const smoothLight = terminator * terminator * (3 - 2 * terminator);
        const sourceRed = earthPixels[source], sourceGreen = earthPixels[source + 1], sourceBlue = earthPixels[source + 2];
        const isOcean = sourceBlue > sourceGreen * 1.25 && sourceBlue > sourceRed * 1.35 && sourceGreen < 100;
        const red = isOcean ? sourceRed * .45 + 13 * .55 : sourceRed;
        const green = isOcean ? sourceGreen * .45 + 78 * .55 : sourceGreen;
        const blue = isOcean ? sourceBlue * .45 + 146 * .55 : sourceBlue;
        const light = (nightBrightness + dayBrightness * smoothLight) * (.8 + .2 * cameraDepth);
        const destination = (y * canvas.width + x) * 4;
        output[destination] = red * light * (1 + smoothLight * .025);
        output[destination + 1] = green * light;
        output[destination + 2] = blue * light * (1 - smoothLight * .025);
        output[destination + 3] = 255;
      }
    }
    earthContext.putImageData(image, 0, 0);
    return true;
  }
  function drawRoutes(cx, cy, radius) {
    world.connections.forEach((edge) => {
      const a = world.locations.find((item) => item.id === edge.from);
      const b = world.locations.find((item) => item.id === edge.to);
      if (!a || !b) return;
      const p1 = project(a.lon, a.lat, cx, cy, radius);
      const p2 = project(b.lon, b.lat, cx, cy, radius);
      if (p1.z <= 0 || p2.z <= 0) return;
      ctx.save();
      ctx.strokeStyle = edge.kind === "trade" ? "rgba(255,213,137,.8)" : edge.kind === "message" ? "rgba(179,162,255,.85)" : "rgba(162,226,209,.58)";
      ctx.lineWidth = edge.kind === "travel" ? 1.5 : 1.2;
      ctx.setLineDash(edge.kind === "trade" ? [2, 4] : edge.kind === "message" ? [1, 4] : []);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y);
      const midx = (p1.x + p2.x) / 2, midy = (p1.y + p2.y) / 2 - radius * .08;
      ctx.quadraticCurveTo(midx, midy, p2.x, p2.y); ctx.stroke();
      ctx.restore();
    });
  }
  function drawMarkers(cx, cy, radius) {
    lastDrawnMarkers = [];
    const all = [
      ...world.locations.map((item) => ({ ...item, markerType: "location" })),
      ...world.characters.map((item, index) => {
        const place = world.locations.find((location) => location.id === item.locationId) || world.locations[0];
        const angle = index * 2.4;
        return place ? { ...item, lon: place.lon + Math.cos(angle) * 9, lat: place.lat + Math.sin(angle) * 7, markerType: "character", icon: "☻", type: "Worldfolk" } : null;
      }).filter(Boolean),
      ...world.objects.map((item, index) => {
        const place = world.locations.find((location) => location.id === item.locationId) || world.locations[0];
        return place ? { ...item, lon: place.lon - 8 - index * 2, lat: place.lat + 5, markerType: "object" } : null;
      }).filter(Boolean),
      ...(() => {
        const eventPlace = world.locations.find((place) => place.id === world.lastEvent?.locationId) || world.locations[0];
        return eventPlace && world.lastEvent && world.lastEvent.type !== "beginning"
          ? [{ ...eventPlace, lon: eventPlace.lon + 7, lat: eventPlace.lat + 4, markerType: "event", type: "Recent event" }]
          : [];
      })()
    ];
    all.forEach((item, index) => {
      const point = project(item.lon, item.lat, cx, cy, radius);
      if (point.z < .06) return;
      const selectedItem = selected?.id === item.id;
      const size = selectedItem ? 8 : item.markerType === "character" ? 5.2 : item.markerType === "object" ? 6.2 : 5.6;
      lastDrawnMarkers.push({ ...point, size, item, markerType: item.markerType });
      if (item.markerType === "event" && world.lastEvent?.createdAt) {
        const age = Date.now() - world.lastEvent.createdAt;
        if (age >= 0 && age < 4200) {
          const progress = age / 4200;
          ctx.beginPath(); ctx.arc(point.x, point.y, size + 4 + progress * 9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,159,145,${.48 * (1 - progress)})`; ctx.lineWidth = 1.2; ctx.stroke();
        }
      }
      if (selectedItem) {
        ctx.beginPath(); ctx.arc(point.x, point.y, size + 7, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(226,216,255,.58)"; ctx.lineWidth = 1; ctx.stroke();
      }
      ctx.save();
      ctx.shadowColor = item.markerType === "character" ? "#b9a4ff" : world.palette.accent;
      ctx.shadowBlur = 9;
      ctx.fillStyle = item.markerType === "character" ? "#c4aaff" : item.markerType === "event" ? "#ff9f91" : item.markerType === "object" ? "#9de2ce" : world.palette.accent;
      ctx.strokeStyle = "#1c2440"; ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (item.markerType === "character") {
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
      } else if (item.markerType === "event") {
        for (let corner = 0; corner < 8; corner++) {
          const angle = -Math.PI / 2 + corner * Math.PI / 4;
          const pointRadius = corner % 2 === 0 ? size + 1 : size * .42;
          const x = point.x + Math.cos(angle) * pointRadius;
          const y = point.y + Math.sin(angle) * pointRadius;
          if (corner === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
      } else if (/city|town|village|station/.test(item.type.toLowerCase())) {
        ctx.rect(point.x - size * .72, point.y - size * .72, size * 1.44, size * 1.44);
      } else if (/landmark|observatory/.test(item.type.toLowerCase())) {
        ctx.moveTo(point.x, point.y - size);
        ctx.lineTo(point.x + size, point.y + size * .75);
        ctx.lineTo(point.x - size, point.y + size * .75);
        ctx.closePath();
      } else if (/resource|object/.test(item.type.toLowerCase())) {
        for (let corner = 0; corner < 6; corner++) {
          const angle = -Math.PI / 2 + corner * Math.PI / 3;
          const x = point.x + Math.cos(angle) * size;
          const y = point.y + Math.sin(angle) * size;
          if (corner === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
      } else {
        ctx.moveTo(point.x, point.y - size);
        ctx.lineTo(point.x + size, point.y);
        ctx.lineTo(point.x, point.y + size);
        ctx.lineTo(point.x - size, point.y);
        ctx.closePath();
      }
      ctx.fill(); ctx.stroke(); ctx.restore();
      if (view.zoom > 1.12 && (index < 5 || selectedItem)) {
        ctx.font = "9px DM Sans, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "bottom";
        ctx.fillStyle = "rgba(246,242,255,.9)";
        ctx.fillText(item.name, point.x, point.y - size - 4);
      }
    });
  }
  function escapeHtml(text) { return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]); }

  function animate(timestamp) {
    if (!view.paused && !reducedMotion && timestamp - lastFrame > 65 && !dragging) {
      view.yaw += .0009;
      lastFrame = timestamp;
      drawWorld();
    }
    requestAnimationFrame(animate);
  }
  function eventCanvasPosition(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
  function distanceBetweenPointers() {
    const points = [...activePointers.values()];
    return points.length < 2 ? 0 : Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
  }
  function nearestMarker(point) {
    let nearest = null, distance = Infinity;
    lastDrawnMarkers.forEach((marker) => {
      const d = Math.hypot(marker.x - point.x, marker.y - point.y);
      if (d < Math.max(13, marker.size + 7) && d < distance) { nearest = marker; distance = d; }
    });
    return nearest;
  }

  function scheduleSave() {
    setSaveState("Saving…", "saving");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 350);
  }
  function saveNow() {
    try {
      localStorage.setItem("worldweaver.savedWorld", JSON.stringify(world));
      setSaveState("Saved locally", "saved");
      $("#saveButton").disabled = false;
    } catch (error) {
      console.error("Could not save your world.", error);
      setSaveState("Save unavailable", "error");
      showToast("This browser couldn't save the world. Your current session is still here.");
    }
  }
  function setSaveState(label, status) {
    $("#saveLabel").textContent = label;
    $("#saveState").dataset.status = status;
  }
  function feedback(text, withUndo) {
    const container = $("#changeFeedback");
    container.classList.add("visible");
    container.textContent = text;
    if (withUndo) {
      const undo = document.createElement("button");
      undo.type = "button"; undo.className = "inline-undo"; undo.textContent = " Undo";
      undo.addEventListener("click", undoChange);
      container.append(undo);
    }
  }
  function undoChange() {
    const prior = undoStack.pop();
    if (!prior) return;
    try { world = JSON.parse(prior); } catch (error) { console.error("Could not restore the previous world.", error); return; }
    $("#changeFeedback").classList.remove("visible");
    selected = null;
    render(); scheduleSave(); showToast("Undid your last change.");
  }
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
  }

  function generateFromPrompt() {
    const prompt = $("#worldPrompt").value.trim();
    if (!prompt) {
      $("#worldPrompt").focus();
      showToast("Add a sentence about your world first.");
      return;
    }
    $("#loadingOverlay").hidden = false;
    $("#generateButton").disabled = true;
    setTimeout(() => {
      world = createWorld(prompt);
      undoStack = [];
      selected = null;
      view = { yaw: .38, pitch: -.08, zoom: 1, paused: false };
      $("#loadingOverlay").hidden = true;
      $("#generateButton").disabled = false;
      $("#changeFeedback").classList.remove("visible");
      render();
      scheduleSave();
      showToast(`${world.name} is ready to explore.`);
    }, 420);
  }
  function newWorld() {
    if (!window.confirm("Start a new world? This replaces the world currently saved on this device.")) return;
    world = makeWorld("Untitled World", "A blank canvas for whatever you imagine next.", "A fresh beginning", "default");
    world.locations.push(loc("First Light", "Landmark", "The first point on a world that is all yours.", -20, 12, "✧"));
    world.events.unshift({ id: cryptoId(), day: 1, title: "A fresh beginning", text: "A new blank world is ready for your ideas.", type: "beginning" });
    world.lastEvent = world.events[0];
    selected = null; undoStack = [];
    $("#worldPrompt").value = "";
    $("#changeFeedback").classList.remove("visible");
    view = { yaw: .38, pitch: -.08, zoom: 1, paused: false };
    render(); scheduleSave(); showToast("A new world is ready. Describe it whenever you like.");
  }
  function resetSavedWorld() {
    if (!window.confirm("Permanently clear the saved world on this device? This cannot be undone.")) return;
    try {
      localStorage.removeItem("worldweaver.savedWorld");
    } catch (error) {
      console.error("Could not clear the saved world.", error);
      showToast("The saved world could not be cleared in this browser.");
      return;
    }
    world = makeWorld("Untitled World", "Your saved world has been cleared. Dream up a new one!", "A fresh beginning", "default");
    world.locations.push(loc("First Light", "Landmark", "The first point on a world that is all yours.", -20, 12, "✧"));
    world.events.unshift({ id: cryptoId(), day: 1, title: "A fresh beginning", text: "Your saved progress has been cleared. This new world is ready.", type: "beginning" });
    world.lastEvent = world.events[0];
    selected = null; undoStack = [];
    render(); setSaveState("Not saved yet", "saved"); showToast("Saved world cleared.");
  }

  examples.forEach((example) => {
    const button = document.createElement("button");
    button.className = "example-option"; button.type = "button"; button.textContent = example;
    button.addEventListener("click", () => {
      $("#worldPrompt").value = example;
      $("#examplesMenu").hidden = true;
      $("#worldPrompt").focus();
    });
    $("#exampleOptions").append(button);
  });
  $("#examplesButton").addEventListener("click", () => {
    $("#examplesMenu").hidden = !$("#examplesMenu").hidden;
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".creation-card")) $("#examplesMenu").hidden = true;
  });
  $("#generateButton").addEventListener("click", generateFromPrompt);
  $("#worldPrompt").addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") generateFromPrompt();
  });
  $("#changeForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#changeInput");
    if (!input.value.trim()) { input.focus(); return; }
    applySentence(input.value);
    input.value = "";
  });
  $("#advanceButton").addEventListener("click", advanceDay);
  $("#pauseButton").addEventListener("click", togglePause);
  $("#rotationButton").addEventListener("click", () => {
    if (reducedMotion) return;
    view.paused = !view.paused;
    syncRotationControl();
  });
  if (reducedMotion) {
    $("#rotationButton").disabled = true;
    $("#rotationButton").title = "Rotation is off because reduced motion is enabled.";
    $("#rotationButton").setAttribute("aria-label", "Planet rotation disabled by reduced-motion setting");
  }
  $("#zoomInButton").addEventListener("click", () => { view.zoom = Math.min(1.8, view.zoom + .15); drawWorld(); });
  $("#zoomOutButton").addEventListener("click", () => { view.zoom = Math.max(.8, view.zoom - .15); drawWorld(); });
  $("#resetViewButton").addEventListener("click", () => {
    view.yaw = .38; view.pitch = -.08; view.zoom = 1; drawWorld(); showToast("Back to the whole-world view.");
  });
  $("#newWorldButton").addEventListener("click", newWorld);
  $("#resetButton").addEventListener("click", resetSavedWorld);
  $("#saveButton").addEventListener("click", () => { saveNow(); showToast("Your world is saved on this device."); });
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => { activeTab = button.dataset.tab; renderTabs(); });
    button.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const tabs = [...document.querySelectorAll(".tab-button")];
      const index = tabs.indexOf(button);
      const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      next.focus(); next.click();
    });
  });
  canvas.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    if (event.pointerType === "touch") activePointers.set(event.pointerId, eventCanvasPosition(event));
    if (event.pointerType === "touch" && activePointers.size >= 2) {
      dragging = false; dragMoved = true; previousPointer = null; pinchDistance = distanceBetweenPointers();
      canvas.setPointerCapture(event.pointerId);
      return;
    }
    dragging = true; dragMoved = false; previousPointer = eventCanvasPosition(event); pointerPosition = previousPointer;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    const point = eventCanvasPosition(event);
    pointerPosition = point;
    if (event.pointerType === "touch" && activePointers.has(event.pointerId)) {
      activePointers.set(event.pointerId, point);
      if (activePointers.size >= 2) {
        const nextDistance = distanceBetweenPointers();
        if (pinchDistance && nextDistance) view.zoom = Math.max(.8, Math.min(1.8, view.zoom * nextDistance / pinchDistance));
        pinchDistance = nextDistance;
        dragging = false; dragMoved = true; drawWorld(); $("#mapTooltip").style.display = "none";
        return;
      }
    }
    if (dragging && previousPointer) {
      const dx = point.x - previousPointer.x, dy = point.y - previousPointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) dragMoved = true;
      view.yaw += dx / 150;
      view.pitch = Math.max(-1.1, Math.min(1.1, view.pitch + dy / 180));
      previousPointer = point;
      drawWorld();
      $("#mapTooltip").style.display = "none";
      return;
    }
    const marker = nearestMarker(point);
    if (marker) {
      const locationLabel = marker.item.markerType === "location" ? `${marker.item.isFictional === false ? "Real" : "Fictional"} ${marker.item.type}` : marker.item.type;
      $("#mapTooltip").textContent = `${marker.item.name} · ${locationLabel}`;
      $("#mapTooltip").style.display = "block";
      $("#mapTooltip").style.left = `${Math.max(8, Math.min(point.x + 12, canvas.clientWidth - 150))}px`;
      $("#mapTooltip").style.top = `${Math.max(8, point.y - 28)}px`;
      canvas.style.cursor = "pointer";
    } else {
      $("#mapTooltip").style.display = "none";
      canvas.style.cursor = dragging ? "grabbing" : "grab";
    }
  });
  canvas.addEventListener("pointerup", (event) => {
    const wasPinching = event.pointerType === "touch" && activePointers.size >= 2;
    activePointers.delete(event.pointerId);
    if (wasPinching) {
      dragging = false; dragMoved = true; previousPointer = null; pinchDistance = null;
      return;
    }
    if (!dragging) return;
    const point = eventCanvasPosition(event);
    dragging = false;
    if (!dragMoved) {
      const marker = nearestMarker(point);
    if (marker) {
      const type = marker.markerType === "character" ? "character" : marker.markerType === "object" ? "object" : "location";
      selectItem(marker.item, type, marker.markerType !== "character");
    }
    }
    previousPointer = null;
  });
  canvas.addEventListener("pointercancel", (event) => {
    activePointers.delete(event.pointerId);
    dragging = false; previousPointer = null; pinchDistance = null;
  });
  canvas.addEventListener("wheel", (event) => {
    event.preventDefault();
    view.zoom = Math.max(.8, Math.min(1.8, view.zoom + (event.deltaY < 0 ? .08 : -.08)));
    drawWorld();
  }, { passive: false });
  canvas.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") { view.zoom = Math.min(1.8, view.zoom + .12); drawWorld(); }
    if (event.key === "-") { view.zoom = Math.max(.8, view.zoom - .12); drawWorld(); }
    if (event.key === "Escape") { selected = null; render(); }
  });
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Interactive illustrated globe. Drag to rotate. Use plus and minus buttons to zoom. Select a place from the list to focus it.");
  new ResizeObserver(resizeCanvas).observe($("#globeFrame"));
  window.addEventListener("resize", resizeCanvas);
  render();
  if (saved) setSaveState("Saved locally", "saved");
  else { render(); scheduleSave(); }
  resizeCanvas();
  requestAnimationFrame(animate);
})();
