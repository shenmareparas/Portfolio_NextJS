import type { Project, ProjectIndexItem } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "pathwise",
    license: "GPL-3.0",
    categories: ["Mobile"],
    title: "Pathwise",
    description: "Draw one path through every tile and checkpoint in order.",
    fullDescription:
      "Pathwise is an Android puzzle game with one solution per board. Start at 1, visit the numbered checkpoints in order and cover every tile without crossing your path. If you hit a dead end, drag back along the route or use a hint to find the next move. The Journey starts with 10,000 offline levels and downloads new chapters as you progress. Daily Challenge offers three fresh boards each day, while Time Attack lets you race the clock for one, three or five minutes.",
    tags: [
      "Flutter",
      "Android",
      "Dart",
      "Puzzles",
      "Google Play Games",
      "Offline",
    ],
    links: {
      github: "https://github.com/Tabletop-Games/Pathwise",
    },
    image: "/project/pathwise/banner.webp",
    logo: "/project/pathwise/logo.webp",
    accentColor: {
      light: "#265B49",
      dark: "#F5CC66",
    },
    galleryLayout: "carousel",
    gallery: [
      "/project/pathwise/route.webp",
      "/project/pathwise/journey.webp",
      "/project/pathwise/home.webp",
      "/project/pathwise/tutorial.webp",
      "/project/pathwise/shop.webp",
      "/project/pathwise/tips.webp",
    ],
    galleryMeta: [
      {
        title: "Drawing a Route",
        alt: "A green path connects the first three checkpoints on a four-by-four board above a tropical bay.",
      },
      {
        title: "Journey",
        alt: "The Journey map follows a sandy shoreline from the current level to six locked levels.",
      },
      {
        title: "Game Modes",
        alt: "Pathwise home screen with the Journey campaign, Daily Challenge and Time Attack.",
      },
      {
        title: "How to Play",
        alt: "The tutorial highlights the tile below checkpoint 1 to guide the first move.",
      },
      {
        title: "Board Themes",
        alt: "Store previews compare the same route in Blackwater, Field, High Contrast and Terracotta.",
      },
      {
        title: "Path Tips",
        alt: "A compass marks the equipped path tip alongside crystal, star and animal designs.",
      },
    ],
  },
  {
    slug: "play-store-ai-review",
    license: "MIT",
    categories: ["Web", "AI Features"],
    title: "Review Desk for Google Play",
    description: "Track app ratings and draft review replies with Gemini.",
    fullDescription:
      "Review Desk brings live Google Play reviews, CSV uploads, and historical reports from Cloud Storage into one inbox. Teams can filter by rating, language, app version, or reply status, then select release notes to guide Gemini’s drafts. Developers can edit each reply within Google Play’s 350-character limit and confirm it before publishing. Analytics show how ratings and review volume change across releases.",
    tags: [
      "Next.js",
      "Gemini AI",
      "TypeScript",
      "CSV",
      "Google Play API",
      "Cloud Storage",
    ],
    links: {
      github: "https://github.com/shenmareparas/review-desk-for-google-play",
      demo: "https://play-store-ai-review.vercel.app/",
    },
    image: "/project/play_store_ai_review/review-desk.webp",
    logo: "/project/play_store_ai_review/logo.svg",
    accentColor: {
      light: "#1749B5",
      dark: "#96ADFF",
    },
    share: {
      title: "Review Desk for Google Play",
      description:
        "Organize Google Play reviews, draft replies with Gemini, and compare feedback across app releases.",
    },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/play_store_ai_review/inbox-light.webp",
        dark: "/project/play_store_ai_review/inbox-dark.webp",
      },
      {
        light: "/project/play_store_ai_review/analytics-light.webp",
        dark: "/project/play_store_ai_review/analytics-dark.webp",
      },
      {
        light: "/project/play_store_ai_review/product-light.webp",
        dark: "/project/play_store_ai_review/product-dark.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Review Inbox",
        alt: "Review Desk inbox with rating and language filters, a selected review requesting offline access, and an editable developer reply",
      },
      {
        title: "Review Analytics",
        alt: "Analytics dashboard showing average rating, reply rate, monthly review volume, and breakdowns by app version and language",
      },
      {
        title: "Product Page",
        alt: "Review Desk product page with a sample review, a suggested reply, and options to import a CSV or connect Google Play",
      },
    ],
  },
  {
    slug: "codelens-ai",
    license: "MIT",
    categories: ["Web", "AI Features"],
    title: "CodeLens AI",
    description: "Map GitHub repos and ask AI how the code fits together.",
    fullDescription:
      "CodeLens AI helps developers find their way around an unfamiliar codebase. It reads a GitHub archive in memory and combines code complexity with commit history to highlight files that change often and are hard to maintain. Developers can explore an interactive architecture diagram, ask Gemini questions about the code, and export a Markdown onboarding guide.",
    tags: [
      "React",
      "Gemini AI",
      "Azure",
      ".NET",
      "ASP.NET Core",
      "TypeScript",
      "GitHub",
    ],
    links: {
      github: "https://github.com/shenmareparas/CodeLens-AI",
    },
    image: "/project/codelens-ai/banner.webp",
    logo: "/project/codelens-ai/logo.svg",
    accentColor: {
      light: "#A34B05",
      dark: "#FFBA54",
    },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/codelens-ai/preview-light.webp",
        dark: "/project/codelens-ai/preview-dark.webp",
      },
      {
        light: "/project/codelens-ai/pipeline-light.webp",
        dark: "/project/codelens-ai/pipeline-dark.webp",
      },
      {
        light: "/project/codelens-ai/features-light.webp",
        dark: "/project/codelens-ai/features-dark.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Interactive Repository Demo",
        alt: "CodeLens AI demo showing complexity, language distribution, and a Gemini summary for a sample repository",
      },
      {
        title: "Repository Analysis",
        alt: "Four stages of repository analysis from in-memory streaming to hotspot scoring and architecture documentation",
      },
      {
        title: "Developer Tools",
        alt: "Overview of code hotspots, architecture reports, interactive system maps, and cached audits",
      },
    ],
  },
  {
    slug: "ai-legal-advisor",
    license: "MIT",
    categories: ["Web", "AI Features"],
    title: "AI Legal Advisor",
    description: "Explore rental and contract questions with linked sources.",
    fullDescription:
      "I built AI Legal Advisor to help people trace a legal question back to its source. The homepage walks through sample conversations, and the chat lets you choose a location, ask follow-up questions and open citations. A Spring Boot API matches questions to a small, unreviewed sample catalog covering rentals and contracts in California and contracts in Maharashtra. When a topic falls outside that catalog, the app flags the gap. AI explanations require reviewed sources and a configured Vertex AI model.",
    tags: ["React", "Spring Boot", "Vertex AI", "Java", "TypeScript", "Bun"],
    links: {
      github: "https://github.com/shenmareparas/ai-legal-advisor",
    },
    image: "/project/ai-legal-advisor/scales-banner.webp",
    logo: "/project/ai-legal-advisor/scales-icon.webp",
    accentColor: { light: "#104E3D", dark: "#ACE3BF" },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/ai-legal-advisor/landing-light.webp",
        dark: "/project/ai-legal-advisor/landing-dark.webp",
      },
      {
        light: "/project/ai-legal-advisor/example-light.webp",
        dark: "/project/ai-legal-advisor/example-dark.webp",
      },
      {
        light: "/project/ai-legal-advisor/chat-light.webp",
        dark: "/project/ai-legal-advisor/chat-dark.webp",
      },
      {
        light: "/project/ai-legal-advisor/contract-light.webp",
        dark: "/project/ai-legal-advisor/contract-dark.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Research Homepage",
        alt: "Brass scales above rolling hills beside the introduction and a link to open legal chat.",
      },
      {
        title: "Rental Deposit Example (Sample Data)",
        alt: "An example conversation about deposit deductions links to a California Courts guide.",
      },
      {
        title: "Renter Help",
        alt: "California rental workspace with suggested questions about security deposits and repairs.",
      },
      {
        title: "Contract Review",
        alt: "The Maharashtra workspace offers prompts about agreements and termination clauses.",
      },
    ],
  },
  {
    slug: "chess",
    license: "GPL-3.0",
    categories: ["Mobile", "AI Features"],
    title: "Chess Offline: Play 2 Player",
    description: "Play offline against Stockfish or pass the phone to a friend.",
    fullDescription:
      "Built a high-performance cross-platform chess game using Flutter and the Flame engine. Features the Stockfish 19 AI engine across 5 difficulty levels, offline pass-and-play multiplayer, timed matches, and customizable board themes. Gained 961k+ downloads and maintained a 4+ star rating on the Play Store.",
    tags: [
      "Flutter",
      "Stockfish",
      "Flame",
      "Dart",
      "Android",
      "iOS",
      "Offline",
    ],
    links: {
      github: "https://github.com/shenmareparas/Chess",
      playStore:
        "https://play.google.com/store/apps/details?id=com.shenmareparas.chess",
    },
    image: "/project/chess/banner.webp",
    logo: "/project/chess/logo.webp",
    accentColor: {
      light: "#227A51",
      dark: "#2EA66E",
    },
    share: {
      title: "Chess Offline: Play 2 Player - Stockfish 19 Engine",
      description:
        "High-performance offline chess game with 961k+ downloads, 5 AI difficulty levels, and pass-and-play multiplayer on Google Play.",
    },
    gallery: [
      "/project/chess/1.webp",
      "/project/chess/2.webp",
      "/project/chess/3.webp",
      "/project/chess/4.webp",
      "/project/chess/5.webp",
      "/project/chess/6.webp",
      "/project/chess/7.webp",
      "/project/chess/8.webp",
      "/project/chess/9.webp",
      "/project/chess/10.webp",
      "/project/chess/11.webp",
    ],
    galleryMeta: [
      {
        title: "Match Setup",
        alt: "Chess home screen for choosing one-player or two-player mode, AI difficulty level, piece side, and time limit",
      },
      {
        title: "Settings & Customization",
        alt: "Chess settings screen with app theme picker, piece style selector, piece color toggle, sound, and haptic feedback options",
      },
      {
        title: "Forest Mint Board",
        alt: "Chess gameplay board using the Classic piece style on the Forest Mint theme against Stockfish AI",
      },
      {
        title: "8-Bit Piece Style",
        alt: "Chess gameplay board featuring the pixel art 8-Bit piece style on the Jargon Jade theme",
      },
      {
        title: "Angular Piece Style",
        alt: "Chess gameplay board featuring the geometric Angular piece style on the Lavender Dusk theme",
      },
      {
        title: "Fairy Tale Piece Style",
        alt: "Chess gameplay board featuring the illustrated Fairy Tale piece style on a slate board theme",
      },
      {
        title: "Letters Piece Style",
        alt: "Chess gameplay board featuring minimalist letter pieces on a teal board theme",
      },
      {
        title: "Burgundy Theme",
        alt: "Chess gameplay board with a crimson burgundy palette and outlined classic pieces",
      },
      {
        title: "Walnut Wood Theme",
        alt: "Chess gameplay board with a warm brown walnut wood palette and classic pieces",
      },
      {
        title: "Slate Blue Theme",
        alt: "Chess gameplay board with a slate blue palette and cream classic pieces",
      },
      {
        title: "Charcoal & Gold Theme",
        alt: "Chess gameplay board with a charcoal and muted gold palette and classic pieces",
      },
    ],
  },
  {
    slug: "live-wallpaper-engine-for-macos",
    license: "MIT",
    categories: ["Desktop"],
    title: "Live Wallpaper Engine for macOS",
    description: "Set live wallpapers on your Mac desktop and lock screen.",
    fullDescription:
      "A native macOS menu bar app built in pure Swift, AppKit, and SwiftUI to render smooth, animated wallpapers on the desktop and lock screen. Features hardware-accelerated HEVC playback, an integrated YouTube video downloader, multi-monitor support, and zero-CPU occlusion pausing when windows are covered.",
    tags: [
      "Swift",
      "AppKit",
      "SwiftUI",
      "macOS",
      "AVFoundation",
      "VideoToolbox",
      "yt-dlp",
      "FFmpeg",
    ],
    links: {
      github: "https://github.com/shenmareparas/live-wallpaper",
    },
    image: "/project/live_wallpaper/banner.webp",
    logo: "/project/live_wallpaper/logo.webp",
    accentColor: {
      light: "#0068D9",
      dark: "#0C81FF",
    },
    share: {
      title: "Live Wallpaper Engine for macOS - Dynamic Desktop & Lock Screen",
      description:
        "Native macOS menu bar app built in pure Swift, AppKit, and SwiftUI with hardware-accelerated HEVC playback.",
    },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/live_wallpaper/1a.webp",
        dark: "/project/live_wallpaper/1b.webp",
      },
      {
        light: "/project/live_wallpaper/2a.webp",
        dark: "/project/live_wallpaper/2b.webp",
      },
      {
        light: "/project/live_wallpaper/3a.webp",
        dark: "/project/live_wallpaper/3b.webp",
      },
      {
        light: "/project/live_wallpaper/4a.webp",
        dark: "/project/live_wallpaper/4b.webp",
      },
      {
        light: "/project/live_wallpaper/5a.webp",
        dark: "/project/live_wallpaper/5b.webp",
      },
      "/project/live_wallpaper/6.webp",
    ],
    galleryMeta: [
      {
        title: "Engine Dashboard",
        alt: "Live Wallpaper for macOS dashboard showing active engine status, current HEVC wallpaper preview, quick controls, and diagnostics",
      },
      {
        title: "Wallpaper Library",
        alt: "Live Wallpaper library grid displaying video wallpaper thumbnails, file sizes, and the active wallpaper indicator",
      },
      {
        title: "Preferences",
        alt: "Live Wallpaper preferences panel with playback speed slider, transition fade options, automatic rotation, and launch at login",
      },
      {
        title: "About",
        alt: "Live Wallpaper for macOS about view displaying app icon, version 1.1.0, and app summary",
      },
      {
        title: "Menu Bar Controls",
        alt: "macOS menu bar dropdown for Live Wallpaper showing Pause, Settings, and Quit keyboard shortcuts",
      },
      {
        title: "Desktop Playback",
        alt: "Animated black hole HEVC video playing seamlessly as a live macOS desktop wallpaper",
      },
    ],
  },
  {
    slug: "quickshare-mac",
    license: "MIT",
    categories: ["Desktop"],
    title: "QuickShare for macOS",
    description: "Send files and links between Mac and Android over Wi-Fi.",
    fullDescription:
      "QuickShare builds on the NearDrop protocol core. I added a native macOS transfer panel with accept and decline controls, integrated notifications, and improved Wi-Fi transfers with pipelining and loopback tests.",
    tags: ["Swift", "macOS", "Android", "Wi-Fi", "NearDrop", "Quick Share"],
    links: {
      github: "https://github.com/shenmareparas/QuickShare-Mac",
    },
    image: "/project/quickshare-mac/banner.webp",
    logo: "/project/quickshare-mac/logo.webp",
    accentColor: {
      light: "#00746F",
      dark: "#55DCCD",
    },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/quickshare-mac/menubar-light.webp",
        dark: "/project/quickshare-mac/menubar-dark.webp",
      },
      {
        light: "/project/quickshare-mac/preferences-light.webp",
        dark: "/project/quickshare-mac/preferences.webp",
      },
      {
        light: "/project/quickshare-mac/discovery-light.webp",
        dark: "/project/quickshare-mac/discovery.webp",
      },
      {
        light: "/project/quickshare-mac/storage-light.webp",
        dark: "/project/quickshare-mac/storage.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Menubar",
        alt: "QuickShare scanning for nearby devices with options to drop files, choose files, or connect by QR code",
      },
      {
        title: "General Preferences",
        alt: "QuickShare settings for accepting transfers automatically, launching at login, and naming the Mac",
      },
      {
        title: "Discovery",
        alt: "QuickShare visibility settings and controls for adding favourite devices",
      },
      {
        title: "Storage",
        alt: "QuickShare storage settings with a folder picker for received files",
      },
    ],
  },
  {
    slug: "insync",
    license: "Apache-2.0",
    categories: ["Desktop"],
    title: "InSync",
    description: "Sync video playback with friends on macOS and Windows.",
    fullDescription:
      "InSync is an unofficial fork of Syncplay. I built native interfaces with SwiftUI for macOS and WinUI 3 for Windows. Both communicate with the Python playback engine through a JSON bridge. I also added automated tests that run without a graphical interface.",
    tags: [
      "SwiftUI",
      "WinUI 3",
      "Python",
      "JSON",
      "macOS",
      "Windows",
      "Syncplay",
    ],
    links: {
      github: "https://github.com/shenmareparas/insync",
    },
    image: "/project/insync/banner.webp",
    logo: "/project/insync/logo.webp",
    accentColor: {
      light: "#7135B8",
      dark: "#D0A6FF",
    },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/insync/chat-light.webp",
        dark: "/project/insync/chat-dark.webp",
      },
      {
        light: "/project/insync/playlist-light.webp",
        dark: "/project/insync/playlist-dark.webp",
      },
      {
        light: "/project/insync/playback-light.webp",
        dark: "/project/insync/playback-dark.webp",
      },
      {
        light: "/project/insync/settings-light.webp",
        dark: "/project/insync/settings-dark.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Room Chat",
        alt: "InSync room chat with participant readiness and playback controls",
      },
      {
        title: "Shared Playlist",
        alt: "Shared playlist showing the current video and upcoming episodes",
      },
      {
        title: "Playback & Sync",
        alt: "InSync controls for pausing when someone leaves and correcting playback when a viewer gets ahead",
      },
      {
        title: "Connection Settings",
        alt: "InSync settings for display name, default room, and server address",
      },
    ],
  },
  {
    slug: "orbshacker",
    license: "MIT",
    categories: ["Bots & Automation"],
    title: "OrbsHacker",
    description: "Track Discord Quest progress and claim rewards in one place.",
    fullDescription:
      "OrbsHacker runs inside the Discord desktop client on macOS and Windows. My work on its Orion dashboard focused on keeping the panel open while idle, refreshing quest availability, and showing a clear error with a retry option when a reward claim fails.",
    tags: ["JavaScript", "Discord", "Windows", "macOS"],
    links: {
      github: "https://github.com/shenmareparas/orbshacker",
    },
    image: "/project/orbshacker/banner.webp",
    logo: "/project/orbshacker/orion-bolt.webp",
    accentColor: {
      light: "#2352C7",
      dark: "#80B7FF",
    },
    galleryLayout: "vertical",
    gallery: [
      "/project/orbshacker/picker.webp",
      "/project/orbshacker/progress.webp",
    ],
    galleryMeta: [
      {
        title: "Quest Selection",
        alt: "Orion preview with reward and task filters and five selected sample quests",
      },
      {
        title: "Quest Progress",
        alt: "Orion preview showing completed, running, and queued sample quests with progress bars",
      },
    ],
  },
  {
    slug: "vitb-mess",
    license: "MIT",
    categories: ["Mobile", "Web"],
    title: "VIT Bhopal Mess",
    description: "Search live dining hall menus at VIT Bhopal from any device.",
    fullDescription:
      "Engineered a Flutter-based cross-platform mobile application (Android/iOS) and responsive website that allows VIT students to instantly check available mess food items. Reduced food waste by 20% and cut average food-search time by 15% for over 10,000 daily users. Achieved 4,000+ Play Store downloads with 4.8★ rating and 3,000+ daily website visits.",
    tags: [
      "Flutter",
      "Firebase",
      "JavaScript",
      "Dart",
      "Android",
      "iOS",
      "Web",
    ],
    links: {
      github: "https://github.com/shenmareparas/VIT_Bhopal_Mess",
      demo: "https://vitbmessdemo.vercel.app",
    },
    image: "/project/vitbmess/banner.webp",
    logo: "/project/vitbmess/logo.webp",
    accentColor: {
      light: "#47790C",
      dark: "#56940E",
    },
    share: {
      title: "VIT Bhopal Mess - Real-Time Mess Menu & Food Search",
      description:
        "Cross-platform app & website serving 10,000+ students daily with instant mess menu and food search at VIT University.",
    },
    gallery: [
      {
        light: "/project/vitbmess/1a.webp",
        dark: "/project/vitbmess/1b.webp",
      },
      {
        light: "/project/vitbmess/2a.webp",
        dark: "/project/vitbmess/2b.webp",
      },
      {
        light: "/project/vitbmess/3a.webp",
        dark: "/project/vitbmess/3b.webp",
      },
      {
        light: "/project/vitbmess/4a.webp",
        dark: "/project/vitbmess/4b.webp",
      },
      {
        light: "/project/vitbmess/5a.webp",
        dark: "/project/vitbmess/5b.webp",
      },
      {
        light: "/project/vitbmess/6a.webp",
        dark: "/project/vitbmess/6b.webp",
      },
      {
        light: "/project/vitbmess/7a.webp",
        dark: "/project/vitbmess/7b.webp",
      },
      {
        light: "/project/vitbmess/8a.webp",
        dark: "/project/vitbmess/8b.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Welcome Onboarding",
        alt: "VIT Bhopal Mess onboarding welcome screen introducing real-time campus meal tracking",
      },
      {
        title: "Select Mess Caterer",
        alt: "Onboarding step allowing students to pick their hostel block mess caterer",
      },
      {
        title: "App Theme Setup",
        alt: "Onboarding step for selecting System Default, Light, or Dark appearance",
      },
      {
        title: "Live Mess Menu",
        alt: "VIT Bhopal Mess menu view showing Monday breakfast items with day, meal, and Now quick-jump controls",
      },
      {
        title: "UnderBelly Canteen Search",
        alt: "UnderBelly canteen menu search with category filter pills, prices, and add-to-cart buttons",
      },
      {
        title: "Order Cart",
        alt: "Shopping cart screen with quantity steppers, itemized totals, and WhatsApp Send Order button",
      },
      {
        title: "About VITB Mess",
        alt: "About screen showing VITB Mess version 1.2.0, feedback button, and Play Store download count",
      },
      {
        title: "Settings",
        alt: "Settings screen for switching hostel mess caterer preferences and light or dark theme modes",
      },
    ],
  },
  {
    slug: "yodoc",
    license: "MIT",
    categories: ["Mobile"],
    title: "YoDoc",
    description: "Check symptoms and find first aid tips on your phone.",
    fullDescription:
      "Developed a health-tech mobile application that enables users to input symptoms and receive instant first-aid and over-the-counter medication suggestions. Focused on clean UI/UX and reliable medical data presentation. Reduced user-reported bugs by 25% through rigorous code audits.",
    tags: ["Flutter", "Android", "iOS", "Dart", "First Aid"],
    links: {
      github: "https://github.com/shenmareparas/yodoc",
      playStore:
        "https://play.google.com/store/apps/details?id=com.shenmareparas.yodoc",
    },
    image: "/project/yodoc/banner.webp",
    logo: "/project/yodoc/logo.webp",
    accentColor: {
      light: "#0D71AB",
      dark: "#26A6EF",
    },
    share: {
      title: "YoDoc - Symptom Checker & First-Aid Mobile App",
      description:
        "Health-tech mobile application for symptom analysis and instant verified first-aid recommendations on Google Play.",
    },
    gallery: [
      "/project/yodoc/1.webp",
      "/project/yodoc/2.webp",
      "/project/yodoc/3.webp",
      "/project/yodoc/4.webp",
      "/project/yodoc/5.webp",
    ],
    galleryMeta: [
      {
        title: "Welcome & Profile",
        alt: "YoDoc welcome screen with name and age input fields to start a symptom check",
      },
      {
        title: "Symptom Picker",
        alt: "YoDoc symptom selection grid featuring options such as headache, cold, fever, and stomach ache",
      },
      {
        title: "Location Follow-up",
        alt: "Follow-up prompt asking which part of the stomach is affected",
      },
      {
        title: "Fever Check",
        alt: "Yes or no follow-up question asking whether the user is feeling feverish",
      },
      {
        title: "Medicine Suggestions",
        alt: "Suggested over-the-counter medicines screen showing packaging photos and medication names",
      },
    ],
  },
  {
    slug: "cropshop",
    license: "MIT",
    categories: ["Mobile"],
    title: "CropShop",
    description: "Buy fresh produce directly from farmers through the app.",
    fullDescription:
      "Dual-app system (User + Admin) built with Flutter and Firebase for real-time inventory, orders, and payments. Improved operational efficiency by 45%, reduced manual data entry by 50%, and increased transaction volume by 30%. Features separate dashboards for farmers and buyers.",
    tags: ["Flutter", "Firebase", "Dart", "E-commerce", "Android", "iOS"],
    links: {
      githubAdmin: "https://github.com/shenmareparas/CropShop-Admin",
      github: "https://github.com/shenmareparas/CropShop",
    },
    image: "/project/cropshop/banner.webp",
    logo: "/project/cropshop/logo.webp",
    accentColor: {
      light: "#567627",
      dark: "#82b43c",
    },
    share: {
      title: "CropShop - Agri E-Commerce Platform",
      description:
        "Dual-app mobile ecosystem connecting farmers directly to consumers with real-time inventory, orders, and payments.",
    },
    gallery: [
      {
        light: "/project/cropshop/1a.webp",
        dark: "/project/cropshop/1b.webp",
      },
      {
        light: "/project/cropshop/2a.webp",
        dark: "/project/cropshop/2b.webp",
      },
      {
        light: "/project/cropshop/3a.webp",
        dark: "/project/cropshop/3b.webp",
      },
      {
        light: "/project/cropshop/4a.webp",
        dark: "/project/cropshop/4b.webp",
      },
      {
        light: "/project/cropshop/5a.webp",
        dark: "/project/cropshop/5b.webp",
      },
      {
        light: "/project/cropshop/6a.webp",
        dark: "/project/cropshop/6b.webp",
      },
      {
        light: "/project/cropshop/7a.webp",
        dark: "/project/cropshop/7b.webp",
      },
      {
        light: "/project/cropshop/8a.webp",
        dark: "/project/cropshop/8b.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Storefront Home",
        alt: "CropShop customer home screen featuring a farmer banner, produce categories, and latest arrivals",
      },
      {
        title: "Product Search",
        alt: "CropShop search grid showing fresh vegetables with prices, wishlist toggles, and add-to-cart buttons",
      },
      {
        title: "Shopping Cart",
        alt: "CropShop cart screen displaying item quantity selectors, total cost, and checkout button",
      },
      {
        title: "User Profile",
        alt: "CropShop user profile screen with orders, wishlist, recently viewed, addresses, theme toggle, and logout",
      },
      {
        title: "Admin Dashboard",
        alt: "CropShop admin dashboard with quick actions to add products, inspect inventory, and view orders",
      },
      {
        title: "Upload Product",
        alt: "Admin form for uploading a new produce listing with image picker, category, title, price, quantity, and description",
      },
      {
        title: "Admin Inventory Search",
        alt: "CropShop admin search view displaying listed produce items and prices",
      },
      {
        title: "Placed Orders",
        alt: "CropShop admin placed orders queue listing customer purchases, quantities, and prices",
      },
    ],
  },
  {
    slug: "s-rocks-music",
    license: "MIT",
    categories: ["Mobile", "UI Implementation"],
    title: "S.Rocks.Music",
    description: "A Flutter catalog of music services based on a mobile design.",
    fullDescription:
      "I turned a reference design into a working Flutter app. I built reusable widgets for the search bar, promotional banner, service cards, and bottom navigation. Tapping a card opens a screen that confirms the selected service. The app uses Firebase for data and Provider for state management.",
    tags: ["Flutter", "Firebase", "Provider", "Dart", "UI Implementation"],
    links: {
      github: "https://github.com/shenmareparas/S.Rocks.Music",
      video:
        "https://github.com/user-attachments/assets/9f6b0939-a049-4993-b8bb-13cff8b553ea",
    },
    image: "/project/s_rocks_music/banner.webp",
    logo: "/project/s_rocks_music/logo.webp",
    accentColor: { light: "#A00045", dark: "#FF82B2" },
    gallery: ["/project/s_rocks_music/1.webp", "/project/s_rocks_music/2.webp"],
    galleryMeta: [
      {
        title: "Music Services",
        alt: "Home screen with a free demo offer and cards for production, mixing, lyrics, and vocals",
      },
      {
        title: "Service Selection",
        alt: "Confirmation screen after tapping Music Production",
      },
    ],
  },
  {
    slug: "apple-vision-pro-ui",
    license: "MIT",
    categories: ["Mobile", "UI Implementation"],
    title: "Apple Vision Pro UI",
    description: "Browse an Apple Vision Pro storefront recreated in Flutter.",
    fullDescription:
      "I built a working Flutter app from a reference design for Apple Vision Pro. I implemented the product introduction and detail screens, including the headset imagery, pricing, and preorder button.",
    tags: [
      "Flutter",
      "Dart",
      "Android",
      "iOS",
      "UI Implementation",
      "Storefront",
    ],
    links: {
      github: "https://github.com/shenmareparas/Apple_Vision_Pro_UI",
    },
    image: "/project/vision_pro/banner.webp",
    logo: "/project/vision_pro/logo.svg",
    accentColor: {
      light: "#5D5D5D",
      dark: "#DBDED6",
    },
    gallery: ["/project/vision_pro/1.webp", "/project/vision_pro/2.webp"],
    galleryMeta: [
      {
        title: "Spatial Hero Screen",
        alt: "Apple Vision Pro UI concept hero screen highlighting eye, hand, and voice navigation with a Buy Now button",
      },
      {
        title: "Product Detail View",
        alt: "Apple Vision Pro concept detail screen displaying headset render, $3,499 pricing, and Preorder button",
      },
    ],
    share: {
      title: "Apple Vision Pro UI - Spatial Design Concept in Flutter",
      description:
        "Flutter UI concept exploring immersive, spatial computing interfaces inspired by Apple Vision Pro.",
    },
  },
  {
    slug: "music-player",
    license: "MIT",
    categories: ["Mobile"],
    title: "Music Player",
    description: "Stream music on Android with a layout that adapts to your screen.",
    fullDescription:
      "Native Android music streaming application built with Kotlin and Jetpack Compose. Features adaptive gradient backgrounds, REST API integration, tab views, playback controls, swipe gestures, and haptic feedback.",
    tags: ["Kotlin", "Jetpack Compose", "Android", "REST API"],
    links: {
      github: "https://github.com/shenmareparas/music_player",
    },
    image: "/project/music_player/banner.webp",
    logo: "/project/music_player/logo.webp",
    accentColor: {
      light: "#167C3C",
      dark: "#21BF5C",
    },
    gallery: [
      "/project/music_player/1.webp",
      "/project/music_player/2.webp",
      "/project/music_player/3.webp",
    ],
    galleryMeta: [
      {
        title: "Now Playing",
        alt: "Music Player now playing screen with swipeable album art carousel, adaptive background gradient, scrubber, and playback controls",
      },
      {
        title: "Track List & Mini Player",
        alt: "For You track list screen with circular album art, tab navigation, and docked mini player bar",
      },
      {
        title: "For You Feed",
        alt: "For You track list view alongside the Top Tracks tab switcher",
      },
    ],
    share: {
      title: "Music Player - Kotlin & Jetpack Compose Streaming App",
      description:
        "Native Android music streaming app with adaptive gradient backgrounds, swipe gestures, and haptic feedback.",
    },
  },
  {
    slug: "nextjs-portfolio",
    license: "MIT",
    categories: ["Web"],
    title: "Next.js Portfolio",
    description: "Explore my projects, engineering blog and GitHub activity.",
    fullDescription:
      "I built this site with the Next.js App Router and TypeScript. Visitors can search projects by technology, filter articles by topic, and switch between grid and list views. Project galleries pair light and dark screenshots, while articles include interactive charts and code examples. A command palette provides keyboard shortcuts for navigating the site.",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Three.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    links: {
      github: "https://github.com/shenmareparas/Portfolio_NextJS",
      demo: "https://shenmareparas.tech/",
    },
    image: "/project/nextjs-portfolio/banner.webp",
    logo: "/project/nextjs-portfolio/logo.webp",
    accentColor: { light: "#24272F", dark: "#D3D8E4" },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/nextjs-portfolio/home-light.webp",
        dark: "/project/nextjs-portfolio/home-dark.webp",
      },
      {
        light: "/project/nextjs-portfolio/projects-light.webp",
        dark: "/project/nextjs-portfolio/projects-dark.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Home",
        alt: "Personal introduction with navigation and links to projects and contact information",
      },
      {
        title: "Project Browser",
        alt: "Search and category filters above the Review Desk, CodeLens AI, and Chess project cards",
      },
    ],
  },
  {
    slug: "neumorphic-portfolio",
    license: "MIT",
    categories: ["Web"],
    title: "Neumorphic Portfolio",
    description: "Explore an earlier portfolio with soft shadows and raised cards.",
    fullDescription:
      "I used paired highlights and shadows to give the buttons and project cards a raised appearance. Visitors can browse skills, open project details, and read my résumé and testimonials on one page. The site follows the device color scheme and includes a manual theme switch.",
    tags: ["JavaScript", "Bootstrap", "CSS", "HTML", "Neumorphism"],
    links: {
      github: "https://github.com/shenmareparas/Portfolio_Website_Neumorphism",
      demo: "https://shenmareparasold.vercel.app/",
    },
    image: "/project/neumorphic-portfolio/banner.webp",
    logo: "/project/neumorphic-portfolio/logo.webp",
    accentColor: { light: "#B33E2A", dark: "#FFA08A" },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/neumorphic-portfolio/home-light.webp",
        dark: "/project/neumorphic-portfolio/home-dark.webp",
      },
      {
        light: "/project/neumorphic-portfolio/projects-light.webp",
        dark: "/project/neumorphic-portfolio/projects-dark.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Introduction",
        alt: "Introduction beside a laptop illustration with raised social and skills buttons",
      },
      {
        title: "Project Gallery",
        alt: "Raised cards for VIT Bhopal Mess, Chess, and Apple Vision Pro UI",
      },
    ],
  },
  {
    slug: "flutter-portfolio",
    license: "MIT",
    categories: ["Web"],
    title: "Flutter Portfolio Website",
    description: "A Flutter portfolio with interactive type and a custom cursor.",
    fullDescription:
      "I built an earlier version of my portfolio in Flutter for the web. Visitors move through four sections covering my introduction, background, skills, and contact information. A custom cursor and hover effects respond to pointer movement on desktop.",
    tags: ["Flutter Web", "Dart", "Responsive Design"],
    links: {
      github: "https://github.com/shenmareparas/Portfolio_Website_Flutter",
      demo: "https://shenmareparasflutter.vercel.app/",
    },
    image: "/project/flutter-portfolio/pattern.webp",
    logo: "/project/flutter-portfolio/mark.webp",
    accentColor: { light: "#006F79", dark: "#57DDDD" },
    galleryLayout: "vertical",
    gallery: [
      "/project/flutter-portfolio/1.webp",
      "/project/flutter-portfolio/2.webp",
      "/project/flutter-portfolio/3.webp",
      "/project/flutter-portfolio/4.webp",
    ],
    galleryMeta: [
      {
        title: "Introduction",
        alt: "An introduction to Paras in large white type on a dark background",
      },
      {
        title: "About",
        alt: "About section with a short biography and oversized lettering",
      },
      {
        title: "Skills",
        alt: "Technology names grouped beside the Skills heading",
      },
      {
        title: "Contact",
        alt: "Contact section with a red invitation to start a conversation",
      },
    ],
  },
  {
    slug: "job-app-login",
    license: "MIT",
    categories: ["Mobile", "UI Implementation"],
    title: "Flutter Job App Login UI",
    description: "A job search prototype with welcome and sign-in screens.",
    fullDescription:
      "I built a Flutter prototype that takes job seekers from an illustrated welcome screen to a sign-in form. Register and Sign In open the same form, where users can show or hide their password. The Google, Apple, and Facebook buttons share a reusable widget. Authentication is outside the scope of this prototype.",
    tags: [
      "Flutter",
      "Dart",
      "Prototype",
      "Forms",
      "Material Design",
      "UI Implementation",
    ],
    links: {
      github: "https://github.com/shenmareparas/Flutter-Job-App-Login-UI",
      video:
        "https://github.com/shenmareparas/Flutter-Job-App-Login-UI/assets/112749923/cccc8982-e6cc-46b2-8c3b-24c24c30e030",
    },
    image: "/project/job-app-login/pattern.webp",
    logo: "/project/job-app-login/mark.webp",
    accentColor: { light: "#B33649", dark: "#FF99A2" },
    gallery: [
      "/project/job-app-login/1.webp",
      "/project/job-app-login/2.webp",
    ],
    galleryMeta: [
      {
        title: "Welcome",
        alt: "Job search illustration above Register and Sign In buttons",
      },
      {
        title: "Sign In",
        alt: "Username and password fields with a visibility toggle and three social sign-in buttons",
      },
    ],
  },
  {
    slug: "calculator",
    license: "MIT",
    categories: ["Mobile"],
    title: "Calculator",
    description: "Review past calculations and customize your Android calculator.",
    fullDescription:
      "The calculator evaluates expressions with parentheses and operator precedence. It saves each expression, result, and timestamp on the device so users can revisit earlier calculations. The interface supports light, dark, and system themes, with device colors available on supported Android versions.",
    tags: ["Flutter", "Dart", "Android", "Dynamic Color", "SharedPreferences"],
    links: {
      github: "https://github.com/shenmareparas/Calculator",
    },
    image: "/project/calculator/banner.webp",
    logo: "/project/calculator/logo.webp",
    accentColor: { light: "#52552D", dark: "#CDD795" },
    gallery: [
      "/project/calculator/1.webp",
      "/project/calculator/2.webp",
    ],
    galleryMeta: [
      {
        title: "Standard Calculator",
        alt: "Calculator keypad with the expression 2 + 3 × 4 in the display",
      },
      {
        title: "Appearance",
        alt: "Theme settings for system, light, and dark modes and a system color switch",
      },
    ],
  },
  {
    slug: "eshop",
    license: "MIT",
    categories: ["Mobile"],
    title: "E-Shop",
    description: "Shop as a guest with discounts set through Firebase.",
    fullDescription:
      "E-Shop loads products from DummyJSON and lets shoppers browse as guests or sign in with Firebase. Product cards calculate discounted prices from the catalog data. A Remote Config setting controls whether shoppers see those discounts without requiring an app update.",
    tags: [
      "Flutter",
      "Firebase",
      "Android",
      "Dart",
      "Remote Config",
      "Firebase Auth",
      "DummyJSON",
    ],
    links: {
      github: "https://github.com/shenmareparas/eshop",
      video: "https://youtu.be/qthu4VJdIV0",
    },
    image: "/project/eshop/pattern.webp",
    logo: "/project/eshop/mark.webp",
    accentColor: { light: "#244CB5", dark: "#93B8FF" },
    gallery: [
      "/project/eshop/1.webp",
      "/project/eshop/2.webp",
    ],
    galleryMeta: [
      {
        title: "Sign In",
        alt: "E-Shop login form with password recovery and a guest browsing option",
      },
      {
        title: "Registration",
        alt: "Account creation form with a profile photo picker and password confirmation",
      },
    ],
  },
  {
    slug: "ask-for-date",
    license: "MIT",
    categories: ["Web"],
    title: "Ask for a Date",
    description: "Send a playful invite with a No button that dodges the cursor.",
    fullDescription:
      "I built a two-page React invitation that responds to both mouse and touch input. Hovering over No or tapping it moves the button to a random spot. Choosing Yes opens a celebration page with a link to plan the date on WhatsApp.",
    tags: ["React", "React Router", "JavaScript", "CSS", "WhatsApp"],
    links: {
      github: "https://github.com/shenmareparas/AskForDate",
      demo: "https://ilike.vercel.app/",
    },
    image: "/project/ask-for-date/pattern.webp",
    logo: "/project/ask-for-date/mark.webp",
    accentColor: { light: "#AF235D", dark: "#FF95C4" },
    galleryLayout: "vertical",
    gallery: [
      "/project/ask-for-date/invitation.webp",
      "/project/ask-for-date/confirmation.webp",
    ],
    galleryMeta: [
      {
        title: "Invitation",
        alt: "Animated character above Yes and No buttons on a turquoise gradient",
      },
      {
        title: "Confirmation",
        alt: "Celebration page with a character illustration and a button to plan the date",
      },
    ],
  },
  {
    slug: "stopwatch",
    license: "MIT",
    categories: ["Mobile"],
    title: "Stopwatch",
    description: "A Flutter timer and analog clock with light and dark themes.",
    share: {
      title: "Stopwatch - Neumorphic Timer & Analog Clock in Flutter",
      description:
        "Minimal Flutter stopwatch and analog clock featuring a tactile neumorphic UI for light and dark themes.",
    },
    fullDescription:
      "A beautifully designed Flutter application featuring a stopwatch and analog clock with a modern neumorphic UI design.",
    tags: ["Flutter", "Dart", "Neumorphism", "Android", "iOS"],
    image: "/project/stopwatch/banner.webp",
    logo: "/project/stopwatch/logo.webp",
    accentColor: {
      light: "#D00357",
      dark: "#FC2B80",
    },
    gallery: [
      {
        light: "/project/stopwatch/1a.webp",
        dark: "/project/stopwatch/1b.webp",
      },
      {
        light: "/project/stopwatch/2a.webp",
        dark: "/project/stopwatch/2b.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Idle Timer Dial",
        alt: "Neumorphic analog stopwatch dial in idle state at 00:00:00 with start button",
      },
      {
        title: "Active Stopwatch",
        alt: "Running neumorphic stopwatch showing 0:0:10 elapsed time with play and stop controls",
      },
    ],
    links: {
      github: "https://github.com/shenmareparas/Stopwatch",
    },
  },
  {
    slug: "expense-tracker",
    license: "MIT",
    categories: ["Mobile"],
    title: "Expense Tracker",
    description: "Split bills with friends and chart your spending over time.",
    fullDescription:
      "A modern expense tracker and shared bill splitting app built with Flutter and Supabase. Features 6 flexible split modes, settlement logging, inline math inputs, dynamic category management, interactive FL Chart analytics, and smart caching.",
    tags: [
      "Flutter",
      "Supabase",
      "FL Chart",
      "Dart",
      "Provider",
      "Material 3",
      "Android",
      "iOS",
    ],
    links: {
      github: "https://github.com/shenmareparas/expense_tracker",
    },
    image: "/project/expense_tracker/banner.webp",
    logo: "/project/expense_tracker/logo.webp",
    accentColor: {
      light: "#A75536",
      dark: "#E29D86",
    },
    share: {
      title: "Expense Tracker - Shared Bill Splitting & Supabase Sync",
      description:
        "Modern Flutter expense tracker and group bill splitting app with 6 split modes and Supabase cloud sync.",
    },
    gallery: [
      {
        light: "/project/expense_tracker/1a.webp",
        dark: "/project/expense_tracker/1b.webp",
      },
      {
        light: "/project/expense_tracker/2a.webp",
        dark: "/project/expense_tracker/2b.webp",
      },
      {
        light: "/project/expense_tracker/3a.webp",
        dark: "/project/expense_tracker/3b.webp",
      },
      {
        light: "/project/expense_tracker/4a.webp",
        dark: "/project/expense_tracker/4b.webp",
      },
      {
        light: "/project/expense_tracker/5a.webp",
        dark: "/project/expense_tracker/5b.webp",
      },
      {
        light: "/project/expense_tracker/6a.webp",
        dark: "/project/expense_tracker/6b.webp",
      },
      {
        light: "/project/expense_tracker/7a.webp",
        dark: "/project/expense_tracker/7b.webp",
      },
      {
        light: "/project/expense_tracker/8a.webp",
        dark: "/project/expense_tracker/8b.webp",
      },
      {
        light: "/project/expense_tracker/9a.webp",
        dark: "/project/expense_tracker/9b.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Sign In",
        alt: "Expense Tracker sign in screen with email and password authentication fields",
      },
      {
        title: "Transactions Feed",
        alt: "Daily grouped transactions feed displaying expenses, settlements, payment method tags, and split badges",
      },
      {
        title: "Add Transaction",
        alt: "Add Transaction form with expense or income toggle, category chips, payment method, date picker, and split shortcut",
      },
      {
        title: "Split Expenses",
        alt: "Split Expenses dashboard showing overall balance, owed versus owing totals, and searchable friend balances",
      },
      {
        title: "Create Split Expense",
        alt: "Split Expense form with friend picker, payer selector, split mode dropdown, and category chips",
      },
      {
        title: "Analytics Overview",
        alt: "Analytics screen with date range filters, category chips, total spending summary, and interactive expense trend bar chart",
      },
      {
        title: "Financial Insights",
        alt: "Analytics Financial Insights grid displaying daily average spend, highest spend day, top category, payment mix, and category breakdown",
      },
      {
        title: "Settings",
        alt: "Expense Tracker settings screen for theme mode, category management, haptic feedback, swipe gestures, and analytics defaults",
      },
      {
        title: "Manage Categories",
        alt: "Manage Categories screen with reorderable expense and income categories plus edit and delete controls",
      },
    ],
  },
  {
    slug: "nexu5-discord-music-bot",
    license: "MIT",
    categories: ["Bots & Automation"],
    title: "NEXU5 Discord Music Bot",
    description: "Play music in Discord voice chats and manage the queue.",
    fullDescription:
      "A high-performance Discord Music Bot built with Node.js and Bun. Leverages discord.js v14, @discordjs/voice, and yt-dlp to stream audio with an ultra-low latency pipeline. Features rich button control interfaces, dynamic queue management, interactive song searches, automatic voice channel auto-leave guards, and robust fault-tolerant networking to prevent process crashes.",
    tags: [
      "discord.js",
      "Node.js",
      "TypeScript",
      "Bun",
      "yt-dlp",
      "FFmpeg",
      "@discordjs/voice",
    ],
    links: {
      github: "https://github.com/shenmareparas/nexu5-music-bot",
    },
    image: "/project/nexu5_music_bot/banner.webp",
    logo: "/project/nexu5_music_bot/logo.webp",
    accentColor: {
      light: "#04768A",
      dark: "#06B6D4",
    },
    share: {
      title: "NEXU5 - Ultra-Low Latency Discord Music Bot",
      description:
        "Clean, modern, and performant Discord music bot built with Bun, discord.js v14, and yt-dlp.",
    },
    galleryLayout: "vertical",
    gallery: [
      "/project/nexu5_music_bot/player.webp",
      "/project/nexu5_music_bot/queue.webp",
      "/project/nexu5_music_bot/search.webp",
    ],
    galleryMeta: [
      {
        title: "Now Playing",
        alt: "NEXU5 preview with the current track, upcoming song, and pause, skip, shuffle, queue, and stop buttons",
      },
      {
        title: "Playback Queue",
        alt: "NEXU5 queue preview listing five upcoming tracks, durations, and sample listener names",
      },
      {
        title: "Track Search",
        alt: "NEXU5 search preview with five results and a dropdown for adding tracks to the queue",
      },
    ],
  },
];

function toProjectIndexItem({
  slug,
  title,
  description,
  categories,
  tags,
  image,
  logo,
  accentColor,
}: Project): ProjectIndexItem {
  return {
    slug,
    title,
    description,
    categories,
    tags,
    image,
    logo,
    accentColor,
  };
}

export const projectIndex = projects.map(toProjectIndexItem);

const featuredSlugs = ["play-store-ai-review", "insync", "quickshare-mac"];
export const featuredProjects = featuredSlugs.flatMap((slug) =>
  projectIndex.filter((project) => project.slug === slug),
);
