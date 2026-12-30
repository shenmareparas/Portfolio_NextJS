import type { ExpertiseItem } from "@/types/expertise";

export const expertise: ExpertiseItem[] = [
  {
    title: "Cross-platform apps",
    tools: "Flutter · Dart · Flame",
    description:
      "I built an offline chess game in Flutter with Stockfish opponents and local two-player matches.",
    project: "chess",
  },
  {
    title: "Native Android",
    tools: "Kotlin · Jetpack Compose",
    description:
      "I built a music player with adaptive layouts that keep playback controls within reach on different screen sizes.",
    project: "music-player",
  },
  {
    title: "Desktop software",
    tools: "SwiftUI · WinUI 3 · Python",
    description:
      "I connected native macOS and Windows interfaces to a shared playback engine so friends can watch videos in sync.",
    project: "insync",
  },
  {
    title: "Web applications",
    tools: "Next.js · React · TypeScript",
    description:
      "I built a dashboard for tracking Google Play ratings, analyzing reviews, and drafting replies with Gemini.",
    project: "play-store-ai-review",
  },
];
