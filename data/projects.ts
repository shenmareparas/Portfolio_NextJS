import type { Project, ProjectIndexItem } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "play-store-ai-review",
    title: "Play Store AI Console",
    description:
      "Developer console for fetching Google Play reviews, translating feedback, and publishing Gemini AI replies.",
    fullDescription:
      "A developer console for managing Google Play reviews in one place. Pulls live feedback from the Google Play Developer API, imports historical CSV exports from Google Cloud Storage, and translates multilingual reviews at zero API cost. Generates on-brand replies with Gemini using custom prompts, per-review instructions, and 350-character guardrails, then publishes straight to the Play Console in one click.",
    featured: true,
    tags: ["Next.js", "Gemini AI", "Google Play API", "TypeScript"],
    links: {
      github: "https://github.com/shenmareparas/play-store-ai-review",
    },
    image: "/project/play_store_ai_review/banner.webp",
    logo: "/project/play_store_ai_review/logo.webp",
    accentColor: {
      light: "#267B3D",
      dark: "#34A853",
    },
    share: {
      title: "Play Store AI Console - Google Play Reviews with Gemini AI",
      description:
        "Specialized developer console for fetching Google Play reviews and automating contextual replies using Gemini AI.",
    },
    galleryLayout: "vertical",
    gallery: [
      {
        light: "/project/play_store_ai_review/1a.webp",
        dark: "/project/play_store_ai_review/1b.webp",
      },
      {
        light: "/project/play_store_ai_review/2a.webp",
        dark: "/project/play_store_ai_review/2b.webp",
      },
      {
        light: "/project/play_store_ai_review/3a.webp",
        dark: "/project/play_store_ai_review/3b.webp",
      },
    ],
    galleryMeta: [
      {
        title: "Live Reviews & AI Replies",
        alt: "Play Store AI Console showing live Google Play reviews, automatic Japanese to English translation, and a published Gemini reply",
      },
      {
        title: "Patch Notes & Release Context",
        alt: "Play Store AI Console patch notes screen used to supply release highlights and bug fixes as context for Gemini replies",
      },
      {
        title: "System Settings & AI Config",
        alt: "Play Store AI Console settings screen for Google Play service account credentials, Cloud Storage URI, and Gemini AI model selection",
      },
    ],
  },
  {
    slug: "chess",
    title: "Chess Offline: Play 2 Player",
    description:
      "Feature-rich offline chess game with Stockfish AI and pass-and-play 2-player mode.",
    fullDescription:
      "Built a high-performance cross-platform chess game using Flutter and the Flame engine. Features the Stockfish 19 AI engine across 5 difficulty levels, offline pass-and-play multiplayer, timed matches, and customizable board themes. Gained 961k+ downloads and maintained a 4+ star rating on the Play Store.",
    featured: true,
    tags: ["Flutter", "Dart", "Flame Engine", "Chess AI", "Android", "iOS"],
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
    title: "Live Wallpaper Engine for macOS",
    description:
      "Native macOS dynamic desktop & lock screen wallpaper engine built with Swift and SwiftUI.",
    fullDescription:
      "A native macOS menu bar app built in pure Swift, AppKit, and SwiftUI to render smooth, animated wallpapers on the desktop and lock screen. Features hardware-accelerated HEVC playback, an integrated YouTube video downloader, multi-monitor support, and zero-CPU occlusion pausing when windows are covered.",
    featured: true,
    tags: [
      "Swift",
      "SwiftUI",
      "AppKit",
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
    slug: "vitb-mess",
    title: "VIT Bhopal Mess",
    description:
      "Cross-platform app & website for real-time mess menu search at VIT University.",
    fullDescription:
      "Engineered a Flutter-based cross-platform mobile application (Android/iOS) and responsive website that allows VIT students to instantly check available mess food items. Reduced food waste by 20% and cut average food-search time by 15% for over 10,000 daily users. Achieved 4,000+ Play Store downloads with 4.8★ rating and 3,000+ daily website visits.",
    tags: [
      "Flutter",
      "Dart",
      "JavaScript",
      "Firebase",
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
    title: "YoDoc",
    description: "Symptom checker & first-aid recommendation mobile app.",
    fullDescription:
      "Developed a health-tech mobile application that enables users to input symptoms and receive instant first-aid and over-the-counter medication suggestions. Focused on clean UI/UX and reliable medical data presentation. Reduced user-reported bugs by 25% through rigorous code audits.",
    tags: ["Flutter", "Dart", "Android", "iOS"],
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
    title: "CropShop",
    description:
      "E-commerce platform connecting farmers directly to consumers.",
    fullDescription:
      "Dual-app system (User + Admin) built with Flutter and Firebase for real-time inventory, orders, and payments. Improved operational efficiency by 45%, reduced manual data entry by 50%, and increased transaction volume by 30%. Features separate dashboards for farmers and buyers.",
    tags: ["Flutter", "Dart", "Firebase", "Android", "iOS"],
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
    slug: "apple-vision-pro-ui",
    title: "Apple Vision Pro UI",
    description: "App UI design concept for Apple Vision Pro.",
    fullDescription:
      "A Flutter-based application showcasing UI design concepts for the Apple Vision Pro. Features immersive interfaces and spatial design elements, demonstrating the capabilities of Flutter for spatial computing.",
    tags: ["Flutter", "Dart", "UI Design", "Android", "iOS"],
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
    title: "Music Player",
    description: "Native Android music streaming app with adaptive UI.",
    fullDescription:
      "Native Android music streaming application built with Kotlin and Jetpack Compose. Features adaptive gradient backgrounds, REST API integration, tab views, playback controls, swipe gestures, and haptic feedback.",
    tags: ["Kotlin", "Jetpack Compose", "REST API", "Android"],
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
    slug: "stopwatch",
    title: "Stopwatch",
    description: "Neumorphic Timer App",
    share: {
      title: "Stopwatch - Neumorphic Timer & Analog Clock in Flutter",
      description:
        "Minimal Flutter stopwatch and analog clock featuring a tactile neumorphic UI for light and dark themes.",
    },
    fullDescription:
      "A beautifully designed Flutter application featuring a stopwatch and analog clock with a modern neumorphic UI design.",
    tags: ["Flutter", "Dart", "UI Design", "Android", "iOS"],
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
    title: "Expense Tracker",
    description:
      "Expense tracking & bill splitting app with interactive charts and Supabase sync.",
    fullDescription:
      "A modern expense tracker and shared bill splitting app built with Flutter and Supabase. Features 6 flexible split modes, settlement logging, inline math inputs, dynamic category management, interactive FL Chart analytics, and smart caching.",
    tags: [
      "Flutter",
      "Dart",
      "Supabase",
      "Provider",
      "FL Chart",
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
    title: "NEXU5 Discord Music Bot",
    description:
      "A clean, modern, and performant Discord Music Bot utilizing discord.js v14, @discordjs/voice, and yt-dlp.",
    fullDescription:
      "A high-performance Discord Music Bot built with Node.js and Bun. Leverages discord.js v14, @discordjs/voice, and yt-dlp to stream audio with an ultra-low latency pipeline. Features rich button control interfaces, dynamic queue management, interactive song searches, automatic voice channel auto-leave guards, and robust fault-tolerant networking to prevent process crashes.",
    tags: ["Node.js", "TypeScript", "Bun", "discord.js", "yt-dlp", "FFmpeg"],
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
    gallery: ["/project/nexu5_music_bot/banner.webp"],
    galleryMeta: [
      {
        title: "Now Playing Interface",
        alt: "NEXU5 Discord Music Bot interface showcasing the Now Playing card with skip, pause, stop, queue, volume, and loop controls",
      },
    ],
  },
];

function toProjectIndexItem({
  slug,
  title,
  description,
  tags,
  image,
  logo,
  accentColor,
}: Project): ProjectIndexItem {
  return { slug, title, description, tags, image, logo, accentColor };
}

export const projectIndex = projects.map(toProjectIndexItem);
const featured = projects.filter((project) => project.featured);
export const featuredProjects = (featured.length ? featured : projects)
  .slice(0, 3)
  .map(toProjectIndexItem);
