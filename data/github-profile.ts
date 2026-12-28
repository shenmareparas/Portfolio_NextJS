import { socials } from "@/data/socials";
function getGithubProfileInfo(): {
  username: string;
  profileUrl: string;
} {
  const entry = socials.find((s) => s.name === "GitHub");
  const profileUrl = entry?.href ?? "https://github.com/shenmareparas";
  const fromHandle = entry?.handle?.replace(/^@/, "").trim();
  const fromUrl = profileUrl.split("/").filter(Boolean).pop();
  const username = fromHandle || fromUrl || "shenmareparas";
  return { username, profileUrl };
}

export const githubProfile = getGithubProfileInfo();
