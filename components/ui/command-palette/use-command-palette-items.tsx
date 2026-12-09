"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Home,
  FolderCode,
  User,
  Send,
  QrCode,
  Moon,
  Sun,
  Mail,
  FileDown,
  Github,
  Linkedin,
  Keyboard,
  Phone,
} from "lucide-react";
import { siGoogleplay, siX } from "simple-icons/icons";
import { SimpleIconComponent } from "@/components/ui/simple-icon";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { PaletteItem } from "./types";

function GooglePlayIcon({ className }: { className?: string }) {
  return <SimpleIconComponent icon={siGoogleplay} className={className} />;
}

function XIcon({ className }: { className?: string }) {
  return <SimpleIconComponent icon={siX} className={className} />;
}

interface PaletteItemsConfig {
  router: ReturnType<typeof useRouter>;
  resolvedTheme: string | undefined;
  toggleTheme: () => void;
  copyEmail: () => void;
  copyPhone: () => void;
  onOpenShortcuts?: () => void;
}

export function useCommandPaletteItems({
  router,
  resolvedTheme,
  toggleTheme,
  copyEmail,
  copyPhone,
  onOpenShortcuts,
}: PaletteItemsConfig): PaletteItem[] {
  return useMemo(() => {
    const isDark = resolvedTheme === "dark";

    const navItems: PaletteItem[] = [
      {
        id: "nav-home",
        category: "Navigation",
        title: "Home",
        subtitle: "Return to homepage overview",
        icon: Home,
        badge: "g h",
        keywords: ["home", "main", "start", "landing", "overview"],
        onSelect: () => router.push("/"),
      },
      {
        id: "nav-projects",
        category: "Navigation",
        title: "Projects",
        subtitle: "View all featured works & applications",
        icon: FolderCode,
        badge: "g p",
        keywords: ["projects", "apps", "work", "portfolio", "code"],
        onSelect: () => router.push("/projects"),
      },
      {
        id: "nav-about",
        category: "Navigation",
        title: "About",
        subtitle: "Background, skills, and education",
        icon: User,
        badge: "g a",
        keywords: [
          "about",
          "skills",
          "experience",
          "education",
          "bio",
          "profile",
        ],
        onSelect: () => router.push("/about"),
      },
      {
        id: "nav-contact",
        category: "Navigation",
        title: "Contact",
        subtitle: "Send a message or get in touch",
        icon: Send,
        badge: "g c",
        keywords: ["contact", "message", "email", "hire", "touch"],
        onSelect: () => router.push("/contact"),
      },
      {
        id: "nav-qr",
        category: "Navigation",
        title: "Digital Business Card",
        subtitle: "Direct QR contact card",
        icon: QrCode,
        keywords: ["qr", "card", "business card", "contact card", "vcard"],
        onSelect: () => router.push("/qr"),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      category: "Projects",
      title: p.title,
      subtitle: p.description,
      icon: FolderCode,
      badge: p.tags[0],
      keywords: ["project", "projects", ...p.tags],
      onSelect: () => router.push(`/projects/${p.slug}`),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-theme",
        category: "Actions",
        title: `Change Theme (Switch to ${isDark ? "Light" : "Dark"} Mode)`,
        subtitle: `Toggle between light and dark theme (Current: ${isDark ? "Dark" : "Light"})`,
        icon: isDark ? Sun : Moon,
        badge: "T",
        keywords: [
          "theme",
          "change theme",
          "toggle theme",
          "switch theme",
          "dark",
          "light",
          "mode",
          "color",
          "appearance",
          "switch",
        ],
        onSelect: toggleTheme,
      },
      {
        id: "act-email",
        category: "Actions",
        title: "Copy Email Address",
        subtitle: profile.email,
        icon: Mail,
        keywords: ["email", "copy email", "mail", "contact", "address"],
        onSelect: copyEmail,
      },
      {
        id: "act-phone",
        category: "Actions",
        title: "Copy Phone Number",
        subtitle: profile.phone,
        icon: Phone,
        keywords: [
          "phone",
          "copy phone",
          "call",
          "mobile",
          "contact",
          "number",
          "tel",
        ],
        onSelect: copyPhone,
      },
      {
        id: "act-resume",
        category: "Actions",
        title: "Download Resume",
        subtitle: "Open PDF CV",
        icon: FileDown,
        keywords: ["resume", "cv", "pdf", "download resume", "experience"],
        onSelect: () => window.open(profile.resumeLink, "_blank"),
      },
      {
        id: "act-playstore",
        category: "Actions",
        title: "Open Google Play Store Profile",
        subtitle: "Developer profile & Android apps",
        icon: GooglePlayIcon,
        keywords: [
          "google play",
          "play store",
          "playstore",
          "android",
          "apps",
          "developer",
          "google",
        ],
        onSelect: () =>
          window.open(
            socials.find((s) => s.name === "Play Store")?.href ||
              "https://play.google.com/store/apps/dev?id=5625933656259473047",
            "_blank",
          ),
      },
      {
        id: "act-x",
        category: "Actions",
        title: "Open X Profile",
        subtitle: "x.com/parasshenmare",
        icon: XIcon,
        keywords: ["x", "twitter", "tweet", "social", "profile"],
        onSelect: () =>
          window.open(
            socials.find((s) => s.name.startsWith("X"))?.href ||
              "https://x.com/parasshenmare",
            "_blank",
          ),
      },
      {
        id: "act-github",
        category: "Actions",
        title: "Open GitHub Profile",
        subtitle: "github.com/shenmareparas",
        icon: Github,
        keywords: ["github", "git", "code", "repo", "source"],
        onSelect: () =>
          window.open("https://github.com/shenmareparas", "_blank"),
      },
      {
        id: "act-linkedin",
        category: "Actions",
        title: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/parasshenmare",
        icon: Linkedin,
        keywords: ["linkedin", "social", "network", "connect"],
        onSelect: () =>
          window.open("https://www.linkedin.com/in/parasshenmare", "_blank"),
      },
      {
        id: "act-shortcuts",
        category: "Actions",
        title: "Keyboard Shortcuts",
        subtitle: "View complete list of hotkeys and navigation chords",
        icon: Keyboard,
        badge: "?",
        keywords: [
          "shortcuts",
          "keyboard",
          "hotkeys",
          "help",
          "keys",
          "commands",
          "cheat sheet",
        ],
        onSelect: () => onOpenShortcuts?.(),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [
    resolvedTheme,
    router,
    toggleTheme,
    copyEmail,
    copyPhone,
    onOpenShortcuts,
  ]);
}
