export type Project = {
  slug: string;
  name: string;
  role: string;
  stack: string[];
  summary: string;
  intro: string;
  sections: [string, string][];
  links: [string, string][];
  image: string;
  extra?: string;
};
const github = "https://github.com/kur0gir1/";
export const projects: Project[] = [
  {
    slug: "assetory",
    summary: "Track campus equipment from delivery to inventory checks.",
    name: "Assetory",
    role: "Lead Developer · Architecture & UI/UX",
    stack: ["Flutter", "React", "PostgreSQL"],
    intro:
      "An asset register for La Consolacion College Bacolod, from the first delivery to the next inventory check.",
    image: "Assetory web sign-in screen",
    extra: "mobile",
    sections: [
      [
        "One asset, two contexts",
        "At a desk, staff need a full record of a delivery. In a room full of equipment, they need to identify one item quickly. I led the team’s architecture, development and interface design across those two settings.",
      ],
      [
        "Following the record",
        "I split asset entry into steps and worked on how the database handles delivery history and activity filters. For the reports, I moved PDF generation to React PDF so staff could carry the same record onto paper.",
      ],
      [
        "Taking inventory",
        "I built the initial Flutter app and worked on role-based access and the scanner. The camera runs only while the scanner is active. The mobile and web experiences share a purpose, with different controls for the work at hand.",
      ],
    ],
    links: [
      ["Web app", "https://ppgs-assetory.vercel.app"],
      ["Mobile app", "https://ppgs-assetory-mobile.vercel.app"],
      ["Mobile source", github + "PPGS-Asset-Management-Mobile"],
    ],
  },
  {
    slug: "aspilos",
    summary:
      "An ink-drawn RPG where your fighting style changes the brushwork.",
    name: "ÁSPILOS",
    role: "Solo Developer",
    stack: ["Flutter", "Dart", "Procedural drawing"],
    intro:
      "An incremental mobile RPG drawn in ink. The brushwork changes as the player develops a fighting style.",
    image: "ÁSPILOS original app artwork",
    extra: "chapters",
    sections: [
      [
        "Ink in motion",
        "I wanted combat to read like moving brushwork on parchment. I used procedural strokes for attacks and gave classes different animations so a change of technique has a visible signature.",
      ],
      [
        "Progress that stays",
        "Switching paths keeps the player’s progress. Mastering a path unlocks abilities that can be equipped elsewhere, so experimenting with another class builds on previous choices.",
      ],
      [
        "Beyond the climb",
        "Grand Trials let players test a build while the normal climb continues. Players can carry their progress between installations by exporting and importing a save.",
      ],
    ],
    links: [["Source code", github + "aspilos"]],
  },
  {
    slug: "monolith",
    summary:
      "Stream films from your computer to other screens on your network.",
    name: "Monolith",
    role: "Solo Developer",
    stack: ["Rust", "Tauri", "Axum", "React", "FFmpeg"],
    intro:
      "A desktop media library that streams the files on your own machine to other screens.",
    image: "Monolith original application icon",
    extra: "library",
    sections: [
      [
        "From disk to screen",
        "I built a Rust service to index video files directly from disk. The desktop interface runs in Tauri with React, while Axum serves streams to devices on the local network.",
      ],
      [
        "Working with the hardware",
        "Video files vary in size and format. I used FFmpeg to turn them into short HLS segments during playback. The transcoder can use NVIDIA hardware acceleration or fall back to the CPU.",
      ],
      [
        "Watching together",
        "For watch parties, play, pause and seek actions need to reach everyone in the session. Synchronizing those actions lets people share a moment on separate screens.",
      ],
    ],
    links: [["Source code", github + "monolith-rust"]],
  },
  {
    slug: "zeroday",
    summary: "A browser quiz that turns its own interface against you.",
    name: "ZeroDay Protocol",
    role: "Solo Developer",
    stack: ["React", "Framer Motion", "Game design"],
    intro:
      "A browser quiz where the interface plays against you. Even the clock has its own agenda.",
    image: "ZeroDay Protocol browser game",
    sections: [
      [
        "The unreliable host",
        "I started with a familiar loop. Pick an alias, answer a question and beat the clock. Four difficulty groups give each round a structure that players can learn.",
      ],
      [
        "Breaking the rhythm",
        "Answers can shuffle, the timer can jump and the interface can glitch. Each interruption asks the player to read the screen again instead of trusting their last movement.",
      ],
      [
        "Scoring the run",
        "Difficulty and accuracy shape the result. The leaderboard gives players a reason to try another run after they learn how the game interferes.",
      ],
    ],
    links: [
      ["Play ZeroDay", "https://zeroday-mu.vercel.app"],
      ["Source code", github + "ZeroDay"],
    ],
  },
  {
    slug: "enia",
    summary: "Record campus event attendance even when the connection drops.",
    name: "Enia",
    role: "Co-developer",
    stack: ["Flutter", "Firebase", "Firestore"],
    intro:
      "Event attendance for La Consolacion College Bacolod, designed for the moments when a venue loses its connection.",
    image: "Enia public landing page",
    sections: [
      [
        "Working together",
        "Co-developed by Gilbert Lerion. Our app lets organizers define a venue and time window. Students join with a QR code or an invitation.",
      ],
      [
        "At the venue",
        "I improved the geofence map picker and added printable QR sheets. The team’s attendance flow records checks offline and syncs them to Firestore when connectivity returns.",
      ],
      [
        "Beyond check-in",
        "I worked on the Enia branding and web presence, Firebase setup, push and in-app notifications, and the Android update flow. These pieces connect the initial invitation to the installed app.",
      ],
    ],
    links: [["Visit Enia", "https://lccb-enia.web.app"]],
  },
  {
    slug: "cryptolance",
    summary: "A freelance marketplace prototype for Filipino Web3 talent.",
    name: "Cryptolance",
    role: "Solo UI/UX Designer",
    stack: ["Figma", "Prototyping", "Visual design"],
    intro:
      "A Web3 freelance platform concept for Filipinos. I designed the interface and built the interactive Figma prototype.",
    image:
      "Cryptolance Figma prototype showing the freelance platform homepage",
    sections: [
      [
        "A familiar starting point",
        "The first screen starts with what a freelancer wants to do. Finding work, earning and withdrawing come before the mechanics of Web3.",
      ],
      [
        "Visual hierarchy",
        "I used large white type against a dark field, with an electric blue gradient behind the opening message. The navigation separates the workflow, features and security so a visitor can choose what to investigate first.",
      ],
      [
        "The deliverable",
        "The Figma prototype presents the design direction and interaction flow. It is a concept for exploring the product experience.",
      ],
    ],
    links: [
      [
        "View prototype",
        "https://www.figma.com/proto/LRVU6gPjXZr94HnrZS6GOi/Cryptolance?page-id=0%3A1&node-id=193-11529&starting-point-node-id=193%3A11529&t=tnpdL4P7xn5ZFZWl-1",
      ],
    ],
  },
  {
    slug: "g",
    summary: "Turn plans with friends into quests with photo proof.",
    name: "G!",
    role: "Solo Developer & UI/UX Designer",
    stack: ["React Native", "Expo", "TypeScript", "Firebase"],
    intro:
      "An invitation becomes a quest. G! turns plans with friends into a shared game.",
    image: "G! original brand artwork",
    sections: [
      [
        "Getting a group together",
        "I designed and built a short path from an idea to an invitation. Pick an activity, select friends or a circle, then set a time and meeting point.",
      ],
      [
        "A shared finish line",
        "Participants can see who joined, check the location and add a photo as proof of completion. I connected the React Native screens to Firebase for accounts, quest data and messaging.",
      ],
      [
        "A game around the plan",
        "Pixel lettering, experience points and a leaderboard give ordinary plans a retro game identity. The active quest keeps the practical details in reach.",
      ],
    ],
    links: [],
  },
  {
    slug: "bingo",
    summary: "Live bingo software for school and community events.",
    name: "Bingo Collection",
    role: "Solo Developer & Event Operator",
    stack: ["Web development", "Live events"],
    intro:
      "I generated revenue from software I built and personally operated at live bingo events across two years.",
    image: "BMEG Super Bingo event interface",
    extra: "bata",
    sections: [
      [
        "2025 · Three events",
        "The collection was featured at LCCB Alumni Homecoming and at events for BMEG and Bata National High School. I handled both development and live operation.",
      ],
      [
        "2026 · Back on stage",
        "The software returned for LCCB Alumni Homecoming in 2026. Operating it in person meant I could see the interface from both sides of the event, as the developer and as the person running the game.",
      ],
      [
        "Five live apps",
        "The collection spans card interfaces, a number generator and event-specific versions. Explore the individual deployments below.",
      ],
    ],
    links: [
      ["SIPD Card", "https://sipd-bingo.vercel.app"],
      ["BATA", "https://bata-bingo.vercel.app"],
      ["Number Generator", "https://bingo-numbers.vercel.app"],
      ["1000 Bingo", "https://1000-bingo.vercel.app"],
      ["BMEG", "https://bmeg-superbingo.vercel.app"],
      ["Source code", github + "bingo"],
    ],
  },
];
export const featured = projects.filter((p) => p.slug !== "bingo");
export const archive = [
  ["Bingo Collection", "bingo", "/work/bingo/"],
  ["Ctrl+Map", "mappers", "https://ctrl-map.web.app/"],
  ["DesignSpace", "designspace", "https://designspace-orcin.vercel.app"],
  ["Talarak Foundation", "talarak", "https://talarak.vercel.app"],
  [
    "Password Generator",
    "password",
    "https://base-password-generator.vercel.app",
  ],
];
export const skills: [string, string, string, string[]][] = [
  [
    "Languages",
    "JavaScript, TypeScript, Dart, Rust, Python, PHP, SQL",
    "I use Dart to draw combat scenes in ÁSPILOS and Rust to stream local video in Monolith.",
    ["aspilos", "monolith"],
  ],
  [
    "Frameworks & libraries",
    "React, React Native, Astro, Flutter, Expo, Tauri",
    "I build mobile interfaces in Flutter and React Native, and desktop apps with Tauri.",
    ["enia", "g", "monolith"],
  ],
  [
    "Backend",
    "Node.js, Express, FastAPI, Laravel, Axum",
    "I built Assetory’s API with Node.js and Express. Monolith serves video over a local network with Axum.",
    ["assetory", "monolith"],
  ],
  [
    "Databases",
    "MySQL, PostgreSQL, SQLite, Cloud Firestore",
    "Assetory uses PostgreSQL for inventory records. Enia uses Firestore for attendance data.",
    ["assetory", "enia"],
  ],
  [
    "Infrastructure",
    "NGINX, Docker, Vercel, Firebase, Supabase",
    "I work with containerized services, reverse proxies and hosted apps, including Assetory on Vercel.",
    ["assetory", "zeroday"],
  ],
  [
    "Design & motion",
    "Figma, Three.js, GSAP, Framer Motion",
    "I designed the Cryptolance prototype in Figma and built the animated backgrounds on this site with Three.js.",
    ["cryptolance", "zeroday"],
  ],
  [
    "Tools",
    "Git, GitHub, FFmpeg",
    "I use Git and GitHub for collaboration and FFmpeg for video processing in Monolith.",
    ["enia", "monolith"],
  ],
];
export const number = (i: number) => String(i + 1).padStart(2, "0");
