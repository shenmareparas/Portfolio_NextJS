import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { education, certifications, achievements } from "@/data/education";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { CredentialsSection } from "@/components/about/credentials-section";
import { AboutLanyard } from "@/components/about/about-lanyard";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import { RenderedIcon } from "@/components/ui/rendered-icon";

import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: "Learn more about my background, skills, and education.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutLanyard />
      <div className="relative z-10 container mx-auto px-4 pointer-events-none">
        <FadeIn className="max-w-4xl lg:w-[68%] xl:w-[66%] lg:mx-0 pt-[62svh] sm:pt-[58svh] lg:pt-12 pb-12 space-y-16">
          {/* Bio Section */}
          <section className="space-y-4 pointer-events-auto">
            <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
            <div className="max-w-none space-y-4 text-muted-foreground text-lg leading-relaxed">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          <section className="space-y-6 pointer-events-auto">
            <h2 className="text-3xl font-bold tracking-tight">
              Skills & Tools
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {[
                { title: "Languages", items: skills.languages },
                { title: "Mobile Development", items: skills.mobile },
                { title: "Web Development", items: skills.web },
                { title: "Backend & Services", items: skills.backend },
                {
                  title: "Tools & Technologies",
                  items: skills.tools,
                  fullWidth: true,
                },
              ].map((category) => (
                <div
                  key={category.title}
                  className={
                    category.fullWidth ? "space-y-4 md:col-span-2" : "space-y-4"
                  }
                >
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <Badge
                        key={skill.name}
                        variant="secondary"
                        shape="pill"
                        size="lg"
                        className="gap-2"
                      >
                        {skill.icon && (
                          <RenderedIcon icon={skill.icon} className="h-4 w-4" />
                        )}
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience Section */}
          <section className="space-y-6 pointer-events-auto">
            <h2 className="text-3xl font-bold tracking-tight">
              Work Experience
            </h2>
            <ExperienceTimeline />
          </section>

          {/* Education Section */}
          <section className="space-y-6 pointer-events-auto">
            <h2 className="text-3xl font-bold tracking-tight">Education</h2>
            <div className="space-y-8">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="relative border-l border-muted-foreground/20 pl-6 pb-2"
                >
                  <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-primary" />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold">{edu.institution}</h3>
                    <p className="text-muted-foreground">{edu.degree}</p>
                    <span className="text-sm text-muted-foreground/80">
                      {edu.year}
                    </span>
                    <p className="mt-2 text-muted-foreground">
                      {edu.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Credentials & Recognition Section */}
          <div className="pointer-events-auto">
            <CredentialsSection
              certifications={certifications}
              achievements={achievements}
            />
          </div>
        </FadeIn>
      </div>
    </>
  );
}
