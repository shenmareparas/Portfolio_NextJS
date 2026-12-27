import { OgEyebrow, OgShell } from "@/components/og/og-card";
import { getPortraitDataUrl, getProjectLogoDataUrl } from "@/lib/og-assets";
import type { BlogPost } from "@/types/blog";
import type { Project } from "@/types/project";

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const clean =
    lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${clean.trimEnd()}…`;
}

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export async function HomeOgCard() {
  const portrait = await getPortraitDataUrl();

  return (
    <OgShell accentPrimary="#60a5fa" accentSecondary="#1d4ed8">
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          gap: "44px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            gap: "20px",
          }}
        >
          <OgEyebrow label="Software Developer" accent="#60a5fa" />
          <div
            style={{
              fontSize: "88px",
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              color: "#fafafa",
              display: "flex",
            }}
          >
            Paras Shenmare
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 500,
              lineHeight: 1.28,
              color: "#d4d4d8",
              display: "flex",
            }}
          >
            Flutter · Kotlin · Swift · Next.js
          </div>
        </div>

        <div
          style={{
            width: "300px",
            height: "300px",
            borderRadius: "36px",
            overflow: "hidden",
            border: "4px solid rgba(255,255,255,0.22)",
            backgroundColor: "#18181b",
            display: "flex",
            flexShrink: 0,
            boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portrait}
            alt="Paras Shenmare"
            width={300}
            height={300}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    </OgShell>
  );
}

interface SectionOgCardProps {
  eyebrow: string;
  title: string;
  description: string;
  accentPrimary: string;
  accentSecondary: string;
  badges?: string[];
  showPortrait?: boolean;
  footerRight?: string;
}

export async function SectionOgCard({
  eyebrow,
  title,
  description,
  accentPrimary,
  accentSecondary,
  showPortrait = false,
  footerRight = "Paras Shenmare",
}: SectionOgCardProps) {
  const portrait = showPortrait ? await getPortraitDataUrl() : null;

  return (
    <OgShell
      accentPrimary={accentPrimary}
      accentSecondary={accentSecondary}
      footerRight={footerRight}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          gap: "44px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            gap: "22px",
          }}
        >
          <OgEyebrow label={eyebrow} accent={accentPrimary} />
          <div
            style={{
              fontSize: title.length > 18 ? "74px" : "86px",
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
              color: "#fafafa",
              display: "flex",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 400,
              lineHeight: 1.32,
              color: "#d4d4d8",
              maxWidth: portrait ? "660px" : "920px",
              display: "flex",
            }}
          >
            {truncate(description, 92)}
          </div>
        </div>

        {portrait && (
          <div
            style={{
              width: "290px",
              height: "290px",
              borderRadius: "36px",
              overflow: "hidden",
              border: "4px solid rgba(255,255,255,0.22)",
              backgroundColor: "#18181b",
              display: "flex",
              flexShrink: 0,
              boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait}
              alt="Paras Shenmare"
              width={290}
              height={290}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        )}
      </div>
    </OgShell>
  );
}

export async function ProjectOgCard({ project }: { project: Project }) {
  const logo = await getProjectLogoDataUrl(project.slug);
  const accentDark =
    typeof project.accentColor === "object"
      ? project.accentColor.dark
      : (project.accentColor ?? "#38bdf8");
  const description = project.share?.description ?? project.description;

  return (
    <OgShell
      accentPrimary={accentDark}
      accentSecondary={accentDark}
      footerRight="@shenmareparas"
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          gap: "44px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            gap: "20px",
          }}
        >
          <OgEyebrow label="Project" accent={accentDark} />
          <div
            style={{
              fontSize: project.title.length > 22 ? "66px" : "78px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              color: "#fafafa",
              display: "flex",
            }}
          >
            {project.title}
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 400,
              lineHeight: 1.32,
              color: "#d4d4d8",
              display: "flex",
            }}
          >
            {truncate(description, 92)}
          </div>
        </div>

        {logo && (
          <div
            style={{
              width: "216px",
              height: "216px",
              borderRadius: "44px",
              overflow: "hidden",
              border: `3px solid ${accentDark}88`,
              backgroundColor: "#18181b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
              flexShrink: 0,
              boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo}
              alt={project.title}
              width={168}
              height={168}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        )}
      </div>
    </OgShell>
  );
}

export async function BlogPostOgCard({ post }: { post: BlogPost }) {
  const portrait = await getPortraitDataUrl();
  const colors = post.header?.colors;
  const primary = colors?.[0] ?? "#2563eb";
  const vivid = colors?.[3] ?? "#60a5fa";

  return (
    <OgShell
      accentPrimary={vivid}
      accentSecondary={primary}
      footerRight={`${post.readingTime} · ${formatDate(post.publishedAt)}`}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          gap: "24px",
        }}
      >
        <OgEyebrow label="Blog" accent={vivid} />
        <div
          style={{
            fontSize: post.title.length > 48 ? "52px" : "66px",
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: "#fafafa",
            maxWidth: "980px",
            display: "flex",
          }}
        >
          {truncate(post.title, 78)}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: "6px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "9999px",
              overflow: "hidden",
              border: "2px solid rgba(255,255,255,0.28)",
              display: "flex",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait}
              alt="Paras Shenmare"
              width={52}
              height={52}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 600,
              color: "#e4e4e7",
            }}
          >
            Paras Shenmare
          </span>
        </div>
      </div>
    </OgShell>
  );
}
