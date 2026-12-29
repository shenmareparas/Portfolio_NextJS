"use client";

import { Testimonial } from "@/types/testimonial";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

const TITLE_PREFIX_RE = /^(Dr\.?|Mr\.?|Mrs\.?|Ms\.?|Prof\.?|Sir|Sr\.?|Jr\.?)$/i;

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((word) => !TITLE_PREFIX_RE.test(word))
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StarRating({
  stars = 5,
  className,
}: {
  stars?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-0.5", className)}>
      <span className="sr-only">{stars} out of 5 stars</span>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "h-3.5 w-3.5",
            i < stars
              ? "fill-foreground text-foreground"
              : "fill-muted text-muted-foreground/20",
          )}
        >
          <use href="#testimonial-star" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <Card
      tabIndex={0}
      className="w-[85vw] max-w-[350px] flex-none border border-zinc-200/50 dark:border-white/5 bg-white/50 dark:bg-zinc-900/40 backdrop-blur-md shadow-xl md:mx-6 md:w-[450px] md:max-w-none transition-[border-color,background-color] duration-300 hover:border-zinc-300/50 dark:hover:border-white/10 hover:bg-white/80 dark:hover:bg-zinc-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <CardHeader className="pb-4 md:pb-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 md:gap-4">
            <Avatar className="border border-zinc-200 dark:border-white/10 h-10 w-10 md:h-11 md:w-11">
              {testimonial.image && (
                <AvatarImage src={testimonial.image} alt={testimonial.name} />
              )}
              <AvatarFallback className="bg-primary/5 text-primary font-medium text-xs md:text-sm">
                {getInitials(testimonial.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold leading-none mb-1.5 text-sm md:text-base">
                {testimonial.name}
              </h3>
              <div className="flex items-center text-muted-foreground font-medium gap-1.5 text-[11px] md:gap-2 md:text-xs">
                <span>{testimonial.project}</span>
                {testimonial.platform && (
                  <>
                    <span className="text-border" aria-hidden="true">
                      •
                    </span>
                    <span className="text-muted-foreground">
                      {testimonial.platform}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 md:gap-2">
            <StarRating stars={testimonial.stars} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 md:pb-6">
        <p className="text-[15px] font-normal text-foreground/90 leading-relaxed md:text-foreground/80 md:leading-7 md:tracking-wide">
          {testimonial.content}
        </p>
      </CardContent>
    </Card>
  );
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <section className="defer-offscreen-section w-full max-w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <svg
        aria-hidden="true"
        width={0}
        height={0}
        className="absolute w-0 h-0 overflow-hidden pointer-events-none"
      >
        <symbol id="testimonial-star" viewBox="0 0 24 24">
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </symbol>
      </svg>
      <div className="container mx-auto px-4 flex flex-col items-center justify-center space-y-4 text-center mb-6">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Testimonials
        </h2>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          What others say about working with me
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <Marquee
          draggable
          pauseOnHover
          repeat={2}
          className="[--duration:40s] px-4 py-8 md:px-2 md:py-12"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute hidden md:block inset-y-0 left-0 w-1/3 bg-linear-to-r from-background dark:from-background" />
        <div className="pointer-events-none absolute hidden md:block inset-y-0 right-0 w-1/3 bg-linear-to-l from-background dark:from-background" />
      </div>
    </section>
  );
}
