// Single source of truth for projects: powers the work grid, the project
// detail modal, and the /work/[slug] case-study pages.
// Ported from the static site's site.js PROJECTS object + case-*.html pages.

export type ProjectSlug = "gst" | "jimothy" | "mechaverse" | "vengeance" | "shadow" | "synx";

export type StatusClass = "" | "dev" | "prealpha" | "concept" | "out";

export const GST_STEAM =
  "https://store.steampowered.com/app/5592000/?utm_source=kazperkreative&utm_medium=site&utm_campaign=gst";
export const GST_TRAILER = "https://www.youtube.com/watch?v=GplBNtEAoMk";
export const GST_DISCORD = "https://discord.gg/c9VNp33cp";
export const JIMOTHY_STEAM =
  "https://store.steampowered.com/app/5082200/?utm_source=kazperkreative&utm_medium=site&utm_campaign=jimothy";

export interface ProjectLink {
  url: string;
  label: string;
}

export interface Fact {
  k: string;
  v: string;
}

export interface Pillar {
  ic: string;
  h: string;
  p: string;
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  status: string;
  statusClass: StatusClass;
  flag?: string;
  tags: string[];

  // Work grid
  category: "agency" | "studio";
  inDevelopment: boolean;
  gridLabel: string; // dim sub-label shown under the title in the grid
  gridFlag?: string; // tag/flag shown on the right of the grid meta

  // Modal
  meta: string;
  desc: string;
  art?: string; // key-art image (omit for client-panel projects)
  clientLogo?: string; // logo for client-panel projects (e.g. SynX)

  link?: ProjectLink; // external link
  steamAppId?: string; // embeds the Steam wishlist widget on the case study

  // Case study (/work/[slug])
  caseLead: string;
  facts: Fact[];
  overview: { kicker: string; title: string; lead: string; dim: string };
  pillars: { kicker: string; title: string; items: Pillar[] };
  gallery: { kicker: string; title: string; note: string; images?: string[] };
  faq?: { q: string; a: string }[]; // shown on the case study and as FAQPage data for search
  cta: {
    kicker: string;
    title: string;
    lead: string;
    primary?: ProjectLink;
    comingSoon?: boolean;
  };
}

export const PROJECTS: Record<ProjectSlug, Project> = {
  gst: {
    slug: "gst",
    title: "Ghost Strike Team",
    status: "Early Access · Jan 14, 2027",
    statusClass: "dev",
    flag: "Flagship",
    tags: ["Steam", "Co-op Horror", "Bodycam"],
    category: "studio",
    inDevelopment: true,
    gridLabel: "Steam · Co-op bodycam horror",
    gridFlag: "Flagship",
    meta: "Steam · Windows · Early Access January 14, 2027",
    desc: "Co-op bodycam horror for up to 6 players. Breach a sealed home, airport or mall and get the people out, while the Entity inside possesses them, and you. Shoot them or save them. Then break its curse, trap it, and banish it with a rite you speak into your own microphone.",
    art: "/assets/gst.jpg",
    link: { url: GST_STEAM, label: "Wishlist on Steam" },
    steamAppId: "5592000",
    caseLead: "Breach. Rescue. Banish. Co-op bodycam horror for up to 6 players, seen only through your own bodycam.",
    facts: [
      { k: "Platform", v: "Steam (Windows)" },
      { k: "Players", v: "Solo with bots, or up to 6" },
      { k: "Early Access", v: "Jan 14, 2027" },
      { k: "Engine", v: "Unreal Engine 5" },
    ],
    overview: {
      kicker: "Overview",
      title: "Shoot them or save them.",
      lead: "Ghost Strike Team sends a squad of paranormal operators into a sealed home, airport or mall to get the people out. The Entity inside possesses civilians and your own teammates, so every encounter comes down to a choice made in seconds.",
      dim: "Everything you see is your own bodycam footage: the fisheye, the static, the burn-in. Each operator has a role, the Entity is played by the AI or by another player, and the only way to end it is to trap it and speak the rite out loud into your mic.",
    },
    pillars: {
      kicker: "Pillars",
      title: "What makes it different.",
      items: [
        { ic: "◇", h: "Shoot or save", p: "The Entity takes the people you came to rescue, and sometimes the operator next to you." },
        { ic: "◈", h: "Speak the rite", p: "You banish it with your own voice: the rite is spoken into your microphone, not pressed on a key." },
        { ic: "◆", h: "Only the bodycam", p: "No HUD to hide behind. Your squad, your footage, the lens on your chest." },
      ],
    },
    gallery: {
      kicker: "Gallery",
      title: "Straight from the bodycam.",
      note: "Captured in Unreal Engine 5 · more on the Steam page",
      images: ["/assets/gst-1.jpg", "/assets/gst-3.jpg", "/assets/gst-4.jpg"],
    },
    faq: [
      { q: "Can I play solo?", a: "Yes. Play alone and AI bots fill every open seat in your squad. Give them orders from the command menu (follow, hold, move, breach) or let them search on their own, and choose which role and gear each one brings. You can also go in by yourself. Roles and their gear can be swapped at the GST van at any time." },
      { q: "How is the game balanced for smaller squads?", a: "The Entity scales to the squad it's hunting. Whether you go in alone, with bots or with a full squad of friends, it's tuned to give you a fair fight." },
      { q: "Is there only one enemy?", a: "There's one Entity per job, but it never fights alone. It possesses the civilians you came to rescue and turns them against you, armed with kitchen knives or whatever else they can grab. It can take control of your own teammates and turn their weapons on the squad. It wakes toys that charge at you, and its curse spreads roots through the building that grab and lash at anyone nearby. One demon, and everything around you can become its weapon." },
      { q: "Will there be enemy variety?", a: "The Entity is the one enemy, but no two encounters play the same. Who it takes, how it moves a possessed body and when it chooses to show itself all change from job to job, and the house reshuffles its layout every match. You can also face a human Entity instead of the AI, in ranked PvP or against friends in a simulated job." },
    ],
    cta: {
      kicker: "Wishlist now",
      title: "Early Access January 14, 2027.",
      lead: "Wishlist Ghost Strike Team on Steam and you'll hear the moment the squad deploys.",
      primary: { url: GST_STEAM, label: "Wishlist on Steam ↗" },
    },
  },

  jimothy: {
    slug: "jimothy",
    title: "Jimothy's Adventure",
    status: "Out Now",
    statusClass: "out",
    tags: ["Steam", "Stealth", "Comedy"],
    category: "studio",
    inDevelopment: false,
    gridLabel: "Steam · Stealth comedy",
    gridFlag: "Released",
    meta: "Steam · Windows · Out now · $4.99",
    desc: "Play as Jimothy, a raccoon trying to keep his family fed. Raid trash cans, haul your loot home, and outsmart increasingly ridiculous patrols as a simple night of scavenging turns into an all-out raccoon hunt.",
    art: "/assets/jimothy.jpg",
    link: { url: JIMOTHY_STEAM, label: "Get it on Steam" },
    steamAppId: "5082200",
    caseLead: "One raccoon dad. One hungry family. Every agency in town.",
    facts: [
      { k: "Platform", v: "Steam (Windows)" },
      { k: "Released", v: "Oct 30, 2026" },
      { k: "Price", v: "$4.99" },
      { k: "Publisher", v: "Nexxverse Games" },
    ],
    overview: {
      kicker: "Overview",
      title: "A night of scavenging that gets out of hand.",
      lead: "Jimothy's Adventure is a single-player stealth comedy. Raid the neighborhood's trash cans, haul your loot home to the babies, and stay out of sight as the suburb escalates its response all the way to the FBI.",
      dim: "It's Kazper's Echo's first released game, developed by the studio and published by Nexxverse Games.",
    },
    pillars: {
      kicker: "Pillars",
      title: "The shape of the night.",
      items: [
        { ic: "◇", h: "Raid and haul", p: "Every bin is a prize. Get the loot home before the babies go hungry." },
        { ic: "◈", h: "Stay unseen", p: "Hide, wait, and slip past patrols that get stranger as the night goes on." },
        { ic: "◆", h: "Escalation", p: "The patrols get more ridiculous every night, all the way up to the FBI." },
      ],
    },
    gallery: {
      kicker: "Gallery",
      title: "Out on the street.",
      note: "More on the Steam page",
      images: ["/assets/jimothy-1.jpg", "/assets/jimothy-2.jpg", "/assets/jimothy-3.jpg"],
    },
    cta: {
      kicker: "Out now",
      title: "Feed the babies.",
      lead: "Jimothy's Adventure is out now on Steam for $4.99.",
      primary: { url: JIMOTHY_STEAM, label: "Get it on Steam ↗" },
    },
  },

  mechaverse: {
    slug: "mechaverse",
    title: "MechaVerse",
    status: "Pre-Alpha",
    statusClass: "prealpha",
    tags: ["Roblox", "Mech", "Progression"],
    category: "studio",
    inDevelopment: false,
    gridLabel: "Kazper's Echo · Roblox",
    gridFlag: "Studio",
    meta: "Roblox · After the Unreal slate",
    desc: "Strap into a war-machine and earn your name. Pilot towering mechs, stake your claim, and climb the ranks of the intergalactic Confederation.",
    art: "/assets/mechaverse.jpg",
    link: { url: "https://www.roblox.com/games/7825844132", label: "View on Roblox" },
    caseLead:
      "Pilot towering mechs, stake your claim, and climb the ranks of the intergalactic Confederation.",
    facts: [
      { k: "Platform", v: "Roblox" },
      { k: "Role", v: "In-house studio" },
      { k: "Stage", v: "Pre-alpha" },
      { k: "Window", v: "After Unreal slate" },
    ],
    overview: {
      kicker: "Overview",
      title: "A mech arena built for the Confederation.",
      lead: "MechaVerse is Kazper's Echo's Roblox arena of mech combat and progression. Suit up, fight for territory, and rise through the ranks of the intergalactic Confederation.",
      dim: "Designed to be fast to jump into and deep to master, it's our proving ground for real-time, social gameplay at scale. More world details coming soon.",
    },
    pillars: {
      kicker: "Pillars",
      title: "What makes it tick.",
      items: [
        { ic: "◇", h: "Pilot & progress", p: "Earn your mech, upgrade your loadout, and climb the Confederation ranks." },
        { ic: "◈", h: "Built for Roblox", p: "Fast sessions, social play, and a world that grows with its community." },
        { ic: "◆", h: "Frontier combat", p: "Readable, punchy mech battles tuned for moment-to-moment fun." },
      ],
    },
    gallery: { kicker: "Gallery", title: "Inside the arena.", note: "Gameplay captures coming soon" },
    cta: {
      kicker: "Play the pre-alpha",
      title: "Jump in on Roblox.",
      lead: "MechaVerse is live in pre-alpha. Hop in, pilot a mech, and tell us what you think.",
      primary: { url: "https://www.roblox.com/games/7825844132", label: "View on Roblox ↗" },
    },
  },

  vengeance: {
    slug: "vengeance",
    title: "Vengeance: Beyond the Night",
    status: "Concept",
    statusClass: "concept",
    flag: "Agency × Studio",
    tags: ["Concept", "Action"],
    category: "studio",
    inDevelopment: false,
    gridLabel: "Concept · Action",
    gridFlag: "Agency × Studio",
    meta: "Concept · Unreal Engine 5",
    desc: "One vigilante stands between the city and the rogue AI clawing through its night. Hunt it down, adapt, and hold the line until dawn.",
    art: "/assets/vengeance.jpg",
    caseLead:
      "One vigilante stands between the city and the rogue AI clawing through its night.",
    facts: [
      { k: "Stage", v: "Concept" },
      { k: "Genre", v: "Action" },
      { k: "Engine", v: "Unreal Engine 5" },
      { k: "Built", v: "Agency × Studio" },
    ],
    overview: {
      kicker: "Overview",
      title: "A neon-noir hunt against a rogue AI.",
      lead: "Vengeance: Beyond the Night is a story-driven action concept: a lone vigilante hunts the rogue AI tearing through a neon city, and has to hold the line until dawn.",
      dim: "It's an early concept, shaped by the agency and the studio together. The studio's focus right now is Ghost Strike Team's Early Access; Vengeance will get its turn after that.",
    },
    pillars: {
      kicker: "Pillars",
      title: "The shape of the night.",
      items: [
        { ic: "◇", h: "Hunt the night", p: "Stealth and action blend as you stalk the city's rooftops and alleys." },
        { ic: "◈", h: "An AI that fights back", p: "Enemies learn, swarm, and adapt, the threat escalates with you." },
        { ic: "◆", h: "Neon noir", p: "A moody, rain-slicked city built to feel dangerous after dark." },
      ],
    },
    gallery: { kicker: "Concept", title: "Scenes from the city.", note: "Concept art", images: ["/assets/vengeance.jpg"] },
    cta: {
      kicker: "Early concept",
      title: "Follow the night.",
      lead: "Vengeance is an early concept. Follow the studio to hear when it moves forward.",
      comingSoon: true,
    },
  },

  shadow: {
    slug: "shadow",
    title: "Shadows of Beginnings",
    status: "In Development",
    statusClass: "dev",
    tags: ["Steam", "Action RPG"],
    category: "studio",
    inDevelopment: true,
    gridLabel: "Steam · Action RPG",
    gridFlag: "Studio",
    meta: "Steam · Windows · Target Oct 2026",
    desc: "An action-RPG of ruin and rebuilding. Gather what's left, brave the horrors beyond the walls, and bring the Town of Beginnings back from the dark.",
    art: "/assets/sob.jpg",
    link: { url: "https://store.steampowered.com/app/4855310/Shadows_of_Beginnings/", label: "Wishlist on Steam" },
    steamAppId: "4855310",
    caseLead:
      "Rebuild the Town of Beginnings, one expedition into the dark at a time.",
    facts: [
      { k: "Platform", v: "Steam (Windows)" },
      { k: "Stage", v: "In development" },
      { k: "Target", v: "Oct 2026" },
      { k: "Genre", v: "Action RPG" },
    ],
    overview: {
      kicker: "Overview",
      title: "Ruin, rebuilding, and the dark beyond the walls.",
      lead: "Shadows of Beginnings is an action-RPG of ruin and rebuilding. Gather what's left, brave the horrors beyond the walls, and bring the Town of Beginnings back from the dark.",
      dim: "Every expedition feeds the town; every rebuilt corner pushes the dark back a little further. More on the world and combat coming soon.",
    },
    pillars: {
      kicker: "Pillars",
      title: "The loop at its heart.",
      items: [
        { ic: "◇", h: "Gather & rebuild", p: "Bring back materials and restore the town piece by piece." },
        { ic: "◈", h: "Brave the dark", p: "Fight the horrors and monsters that prowl beyond the walls." },
        { ic: "◆", h: "A town worth saving", p: "Survivors, stories, and a home that grows as you fight for it." },
      ],
    },
    gallery: {
      kicker: "Gallery",
      title: "From the Town of Beginnings.",
      note: "Captured in Unreal Engine 5 · more at the Steam page",
      images: ["/assets/sob-1.jpg", "/assets/sob-2.jpg", "/assets/sob-3.jpg"],
    },
    cta: {
      kicker: "Wishlist now",
      title: "Help rebuild the town.",
      lead: "Shadows of Beginnings is in development for Steam. Wishlist it now to follow the descent and get notified at launch.",
      primary: { url: "https://store.steampowered.com/app/4855310/Shadows_of_Beginnings/", label: "Wishlist on Steam ↗" },
    },
  },

  synx: {
    slug: "synx",
    title: "SynX",
    status: "Ongoing",
    statusClass: "dev",
    tags: ["QA", "Dev"],
    category: "agency",
    inDevelopment: false,
    gridLabel: "Sensor Ops · QA + Dev",
    gridFlag: "Agency",
    meta: "Sensor Ops · UAS missions & training",
    desc: "An ongoing QA and development partnership with Sensor Ops on SynX, a UAS missions and training platform. From bug triage to feature work, we keep it sharp and shipping.",
    clientLogo: "/assets/sensorops-logo.svg",
    link: { url: "https://sensorops.io/syndojo/", label: "Visit SynX" },
    caseLead:
      "An ongoing QA and development partnership with Sensor Ops on SynX, a UAS missions and training platform.",
    facts: [
      { k: "Client", v: "Sensor Ops" },
      { k: "Engagement", v: "QA + Dev" },
      { k: "Status", v: "Ongoing" },
      { k: "Domain", v: "UAS training" },
    ],
    overview: {
      kicker: "The engagement",
      title: "Keeping SynX sharp and shipping.",
      lead: "Kazper Kreative partners with Sensor Ops on SynX, their UAS (uncrewed aircraft systems) missions and training platform. Our agents handle quality assurance and development work, keeping the product stable, tested, and moving forward.",
      dim: "It's an ongoing, embedded partnership, the kind of agency work where we plug into a client's team and ship alongside them. Outcomes and metrics coming soon.",
    },
    pillars: {
      kicker: "What we do",
      title: "Our role on SynX.",
      items: [
        { ic: "◇", h: "Quality assurance", p: "Structured testing, regression passes, and bug triage across releases." },
        { ic: "◈", h: "Development", p: "Hands-on feature and fix work alongside the Sensor Ops team." },
        { ic: "◆", h: "Ongoing partnership", p: "Embedded, continuous support as the platform evolves." },
      ],
    },
    gallery: {
      kicker: "Gallery",
      title: "SynX in action.",
      note: "Screenshots coming soon (with client approval)",
    },
    cta: {
      kicker: "See it live",
      title: "Explore SynX.",
      lead: "SynX is live and evolving. Take a look at the platform we help build and keep flight-ready.",
      primary: { url: "https://sensorops.io/syndojo/", label: "Visit SynX ↗" },
    },
  },
};

// "mechaverse" (Roblox) and "shadow" (Shadows of Beginnings, shelved Dec 2026)
// are intentionally hidden. Their data is retained above: re-add a slug to this
// array to bring it back across the site. Ghost Strike Team leads.
export const PROJECT_ORDER: ProjectSlug[] = [
  "gst",
  "jimothy",
  "vengeance",
  "synx",
];

export const projectList = (): Project[] => PROJECT_ORDER.map((s) => PROJECTS[s]);
