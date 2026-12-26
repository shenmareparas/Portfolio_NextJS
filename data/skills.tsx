import { Skills } from "@/types/skill";
import { AntigravityIcon } from "@/components/ui/antigravity-icon";
import { AzureIcon } from "@/components/ui/azure-icon";
import { JavaIcon } from "@/components/ui/java-icon";
import { VscodeIcon } from "@/components/ui/vscode-icon";
import {
  siFlutter,
  siKotlin,
  siSwift,
  siFirebase,
  siNodedotjs,
  siBun,
  siSupabase,
  siGit,
  siFigma,
  siXcode,
  siAndroidstudio,
  siAndroid,
  siNextdotjs,
  siPython,
  siDart,
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siTailwindcss,
  siFramer,
  siLinux,
  siCplusplus,
  siCursor,
} from "simple-icons/icons";
import { Globe, Cloud, Database } from "lucide-react";

export const skills: Skills = {
  languages: [
    { name: "JavaScript", icon: siJavascript },
    { name: "TypeScript", icon: siTypescript },
    { name: "Python", icon: siPython },
    { name: "Java", icon: JavaIcon },
    { name: "C++", icon: siCplusplus },
    { name: "Dart", icon: siDart },
    { name: "Kotlin", icon: siKotlin },
    { name: "Swift", icon: siSwift },
    { name: "SQL", icon: Database },
    { name: "HTML", icon: siHtml5 },
    { name: "CSS", icon: siCss },
  ],
  mobile: [
    { name: "React Native", icon: siReact },
    { name: "Flutter", icon: siFlutter },
    { name: "Jetpack Compose", icon: siAndroid },
    { name: "SwiftUI", icon: siSwift },
  ],
  web: [
    { name: "React", icon: siReact },
    { name: "Next.js", icon: siNextdotjs },
    { name: "Tailwind CSS", icon: siTailwindcss },
    { name: "Framer Motion", icon: siFramer },
  ],
  backend: [
    { name: "Node.js", icon: siNodedotjs },
    { name: "Bun", icon: siBun },
    { name: "REST APIs", icon: Globe },
    { name: "Firebase", icon: siFirebase },
    { name: "Supabase", icon: siSupabase },
    { name: "SQL", icon: Database },
    { name: "AWS Cloud", icon: Cloud },
    { name: "Azure", icon: AzureIcon },
  ],
  tools: [
    { name: "Git", icon: siGit },
    { name: "Linux", icon: siLinux },
    { name: "VS Code", icon: VscodeIcon },
    { name: "Cursor", icon: siCursor },
    { name: "XCode", icon: siXcode },
    { name: "Android Studio", icon: siAndroidstudio },
    { name: "Antigravity", icon: AntigravityIcon },
    { name: "Figma", icon: siFigma },
  ],
};
