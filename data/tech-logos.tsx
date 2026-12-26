import { SimpleIconComponent } from "@/components/ui/simple-icon";
import { LogoItem } from "@/components/ui/logo-loop";
import { AntigravityIcon } from "@/components/ui/antigravity-icon";
import { AzureIcon } from "@/components/ui/azure-icon";
import { JavaIcon } from "@/components/ui/java-icon";
import { VscodeIcon } from "@/components/ui/vscode-icon";
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siHtml5,
  siCss,
  siTailwindcss,
  siFramer,
  siFlutter,
  siDart,
  siAndroid,
  siKotlin,
  siSwift,
  siXcode,
  siAndroidstudio,
  siPython,
  siCplusplus,
  siNodedotjs,
  siBun,
  siFirebase,
  siSupabase,
  siGit,
  siLinux,
  siFigma,
  siCursor,
} from "simple-icons/icons";
import { Globe, Cloud, Database } from "lucide-react";

export const techLogos: LogoItem[] = [
  // Web & Frontend
  {
    node: <SimpleIconComponent icon={siReact} className="h-8 w-8" />,
    title: "React",
    hoverColor: `#${siReact.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siNextdotjs} className="h-8 w-8" />,
    title: "Next.js",
  },
  {
    node: <SimpleIconComponent icon={siTypescript} className="h-8 w-8" />,
    title: "TypeScript",
    hoverColor: `#${siTypescript.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siJavascript} className="h-8 w-8" />,
    title: "JavaScript",
    hoverColor: `#${siJavascript.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siHtml5} className="h-8 w-8" />,
    title: "HTML5",
    hoverColor: `#${siHtml5.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siCss} className="h-8 w-8" />,
    title: "CSS3",
    hoverColor: `#${siCss.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siTailwindcss} className="h-8 w-8" />,
    title: "Tailwind CSS",
    hoverColor: `#${siTailwindcss.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siFramer} className="h-8 w-8" />,
    title: "Framer Motion",
    hoverColor: `#${siFramer.hex}`,
  },

  // Mobile
  {
    node: <SimpleIconComponent icon={siFlutter} className="h-8 w-8" />,
    title: "Flutter",
    hoverColor: `#${siFlutter.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siDart} className="h-8 w-8" />,
    title: "Dart",
    hoverColor: `#${siDart.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siAndroid} className="h-8 w-8" />,
    title: "Android",
    hoverColor: `#${siAndroid.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siKotlin} className="h-8 w-8" />,
    title: "Kotlin",
    hoverColor: `#${siKotlin.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siSwift} className="h-8 w-8" />,
    title: "Swift",
    hoverColor: `#${siSwift.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siXcode} className="h-8 w-8" />,
    title: "Xcode",
    hoverColor: `#${siXcode.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siAndroidstudio} className="h-8 w-8" />,
    title: "Android Studio",
    hoverColor: `#${siAndroidstudio.hex}`,
  },

  // Languages & Core
  {
    node: <SimpleIconComponent icon={siPython} className="h-8 w-8" />,
    title: "Python",
    hoverColor: `#${siPython.hex}`,
  },
  {
    node: <JavaIcon className="h-8 w-8" />,
    title: "Java",
    hoverColor: "#ED8B00",
  },
  {
    node: <SimpleIconComponent icon={siCplusplus} className="h-8 w-8" />,
    title: "C++",
    hoverColor: `#${siCplusplus.hex}`,
  },
  {
    node: <Database className="h-8 w-8" aria-hidden="true" />,
    title: "SQL",
    hoverColor: "#336791",
  },

  // Backend & Cloud
  {
    node: <SimpleIconComponent icon={siNodedotjs} className="h-8 w-8" />,
    title: "Node.js",
    hoverColor: `#${siNodedotjs.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siBun} className="h-8 w-8" />,
    title: "Bun",
  },
  {
    node: <Globe className="h-8 w-8" aria-hidden="true" />,
    title: "REST APIs",
    hoverColor: "#0EA5E9",
  },
  {
    node: <SimpleIconComponent icon={siFirebase} className="h-8 w-8" />,
    title: "Firebase",
    hoverColor: `#${siFirebase.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siSupabase} className="h-8 w-8" />,
    title: "Supabase",
    hoverColor: `#${siSupabase.hex}`,
  },
  {
    node: <Cloud className="h-8 w-8" aria-hidden="true" />,
    title: "AWS Cloud",
    hoverColor: "#FF9900",
  },
  {
    node: <AzureIcon className="h-8 w-8" />,
    title: "Azure",
    hoverColor: "#0078D4",
  },

  // Tools & Platforms
  {
    node: <SimpleIconComponent icon={siGit} className="h-8 w-8" />,
    title: "Git",
    hoverColor: `#${siGit.hex}`,
  },
  {
    node: <SimpleIconComponent icon={siLinux} className="h-8 w-8" />,
    title: "Linux",
    hoverColor: `#${siLinux.hex}`,
  },
  {
    node: <VscodeIcon className="h-8 w-8" />,
    title: "VS Code",
    hoverColor: "#007ACC",
  },
  {
    node: <SimpleIconComponent icon={siCursor} className="h-8 w-8" />,
    title: "Cursor",
  },
  {
    node: <AntigravityIcon className="h-8 w-8" />,
    title: "Antigravity",
    hoverColor: "#4285F4",
  },
  {
    node: <SimpleIconComponent icon={siFigma} className="h-8 w-8" />,
    title: "Figma",
    hoverColor: `#${siFigma.hex}`,
  },
];
