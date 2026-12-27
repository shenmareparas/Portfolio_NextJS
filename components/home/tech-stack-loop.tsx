import { LogoLoop } from "@/components/ui/logo-loop";
import { techLogos } from "@/data/tech-logos";

export function TechStackLoop() {
  return (
    <section
      id="tech-stack"
      aria-label="Technologies and frameworks"
      className="w-full py-6 md:py-8 relative overflow-hidden scroll-mt-20 sm:scroll-mt-22 lg:scroll-mt-24"
    >
      <LogoLoop
        logos={techLogos}
        speed={55}
        direction="left"
        logoHeight={34}
        gap={48}
        scaleOnHover
        fadeOut
        fadeOutWidth={0.12}
        labels="hover"
        disableLinks
        ariaLabel="Technologies and tools I work with"
      />
    </section>
  );
}
