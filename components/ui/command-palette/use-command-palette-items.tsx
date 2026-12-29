"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Home,
  FolderCode,
  BookOpen,
  FileText,
  User,
  Send,
  QrCode,
  Moon,
  Sun,
  Mail,
  Link2,
  FileDown,
  Github,
  Linkedin,
  Keyboard,
  Phone,
} from "lucide-react";
import { siGoogleplay, siX } from "simple-icons/icons";
import { SimpleIconComponent } from "@/components/ui/simple-icon";
import type { CommandPaletteProps, PaletteItem } from "./types";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

function GooglePlayIcon({ className }: { className?: string }) {
  return <SimpleIconComponent icon={siGoogleplay} className={className} />;
}

function XIcon({ className }: { className?: string }) {
  return <SimpleIconComponent icon={siX} className={className} />;
}

interface PaletteItemsConfig {
  index: CommandPaletteProps["index"];
  router: ReturnType<typeof useRouter>;
  resolvedTheme: string | undefined;
  toggleTheme: () => void;
  copyEmail: () => void;
  copyPhone: () => void;
  copyCurrentUrl: () => void;
  onOpenShortcuts?: () => void;
}

export function useCommandPaletteItems({
  index,
  router,
  resolvedTheme,
  toggleTheme,
  copyEmail,
  copyPhone,
  copyCurrentUrl,
  onOpenShortcuts,
}: PaletteItemsConfig): PaletteItem[] {
  return useMemo(() => {
    const { projects = [], posts = [] } = index ?? {};
    const isDark = resolvedTheme === "dark";
    const playStore = socials.find((s) => s.name === "Play Store");
    const xSocial = socials.find((s) => s.name.startsWith("X"));
    const github = socials.find((s) => s.name === "GitHub");
    const linkedin = socials.find((s) => s.name === "LinkedIn");

    const navItems: PaletteItem[] = [
      {
        id: "nav-home",
        category: "Navigation",
        title: "Home",
        subtitle: "Return to homepage overview",
        icon: Home,
        badge: "g h",
        actionLabel: "Navigate",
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
        actionLabel: "Navigate",
        keywords: ["projects", "apps", "work", "portfolio", "code"],
        onSelect: () => router.push("/projects"),
      },
      {
        id: "nav-blog",
        category: "Navigation",
        title: "Blog",
        subtitle: "Notes, deep dives, and engineering write-ups",
        icon: BookOpen,
        actionLabel: "Navigate",
        keywords: ["blog", "posts", "articles", "writing", "notes", "read"],
        onSelect: () => router.push("/blog"),
      },
      {
        id: "nav-about",
        category: "Navigation",
        title: "About",
        subtitle: "Background, skills, and education",
        icon: User,
        badge: "g a",
        actionLabel: "Navigate",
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
        actionLabel: "Navigate",
        keywords: ["contact", "message", "email", "hire", "touch"],
        onSelect: () => router.push("/contact"),
      },
      {
        id: "nav-qr",
        category: "Navigation",
        title: "Digital Business Card",
        subtitle: "Direct QR contact card",
        icon: QrCode,
        actionLabel: "Navigate",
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
      imageSrc: p.logo,
      badge: p.tags[0],
      actionLabel: "Open",
      keywords: ["project", "projects", ...p.tags],
      onSelect: () => router.push(`/projects/${p.slug}`),
    }));

    const blogItems: PaletteItem[] = posts.map((post) => ({
      id: `blog-${post.slug}`,
      category: "Blog",
      title: post.title,
      subtitle: post.description,
      icon: FileText,
      gradientColors: post.colors,
      badge: post.draft ? "Draft" : post.readingTime,
      actionLabel: "Open",
      keywords: ["blog", "post", "article", "read", ...post.tags],
      onSelect: () => router.push(`/blog/${post.slug}`),
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "act-theme",
        category: "Actions",
        title: `Switch to ${isDark ? "Light" : "Dark"} Mode`,
        subtitle: `Toggle appearance theme (Current: ${isDark ? "Dark" : "Light"})`,
        icon: isDark ? Sun : Moon,
        badge: "T",
        actionLabel: "Run",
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
        id: "act-copy-url",
        category: "Actions",
        title: "Copy Current Page Link",
        subtitle: "Copy this page's URL to clipboard",
        icon: Link2,
        actionLabel: "Copy",
        keywords: ["copy link", "url", "share", "permalink", "link", "page"],
        onSelect: copyCurrentUrl,
      },
      {
        id: "act-email",
        category: "Actions",
        title: "Copy Email Address",
        subtitle: profile.email,
        icon: Mail,
        actionLabel: "Copy",
        keywords: ["email", "copy email", "mail", "contact", "address"],
        onSelect: copyEmail,
      },
      {
        id: "act-phone",
        category: "Actions",
        title: "Copy Phone Number",
        subtitle: profile.phone,
        icon: Phone,
        actionLabel: "Copy",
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
        subtitle: "Open resume PDF in a new tab",
        icon: FileDown,
        actionLabel: "Open",
        keywords: ["resume", "cv", "pdf", "download resume", "experience"],
        onSelect: () => window.open(profile.resumeLink, "_blank"),
      },
      ...(playStore
        ? [
            {
              id: "act-playstore",
              category: "Actions" as const,
              title: "Open Google Play Store Profile",
              subtitle: "Developer profile & Android apps",
              icon: GooglePlayIcon,
              actionLabel: "Open" as const,
              keywords: [
                "google play",
                "play store",
                "playstore",
                "android",
                "apps",
                "developer",
                "google",
              ],
              onSelect: () => window.open(playStore.href, "_blank"),
            },
          ]
        : []),
      ...(xSocial
        ? [
            {
              id: "act-x",
              category: "Actions" as const,
              title: "Open X Profile",
              subtitle: xSocial.handle,
              icon: XIcon,
              actionLabel: "Open" as const,
              keywords: ["x", "twitter", "tweet", "social", "profile"],
              onSelect: () => window.open(xSocial.href, "_blank"),
            },
          ]
        : []),
      ...(github
        ? [
            {
              id: "act-github",
              category: "Actions" as const,
              title: "Open GitHub Profile",
              subtitle: github.handle,
              icon: Github,
              actionLabel: "Open" as const,
              keywords: ["github", "git", "code", "repo", "source"],
              onSelect: () => window.open(github.href, "_blank"),
            },
          ]
        : []),
      ...(linkedin
        ? [
            {
              id: "act-linkedin",
              category: "Actions" as const,
              title: "Open LinkedIn Profile",
              subtitle: linkedin.handle,
              icon: Linkedin,
              actionLabel: "Open" as const,
              keywords: ["linkedin", "social", "network", "connect"],
              onSelect: () => window.open(linkedin.href, "_blank"),
            },
          ]
        : []),
      {
        id: "act-shortcuts",
        category: "Actions",
        title: "Keyboard Shortcuts",
        subtitle: "View complete list of hotkeys and navigation chords",
        icon: Keyboard,
        badge: "?",
        actionLabel: "Run",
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

    return [...navItems, ...projectItems, ...blogItems, ...actionItems];
  }, [
    index,
    resolvedTheme,
    router,
    toggleTheme,
    copyEmail,
    copyPhone,
    copyCurrentUrl,
    onOpenShortcuts,
  ]);
}
