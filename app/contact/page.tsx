import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactQuickLinks } from "@/components/contact/contact-quick-links";
import { TestimonialCarousel } from "@/components/contact/testimonial-carousel";
import { FadeIn } from "@/components/motion/fade-in";
import { contactConfig } from "@/data/contact";
import { testimonials } from "@/data/testimonials";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Get in touch for mobile app development, web projects, collaborations, or software engineering opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 pt-8 pb-20 sm:pt-12 sm:pb-24">
      <FadeIn>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <section
            aria-labelledby="contact-heading"
            className="flex flex-col justify-center lg:col-span-5 lg:py-4"
          >
            <div className="mb-8 space-y-2.5">
              <h1
                id="contact-heading"
                className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                {contactConfig.headline}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground">
                {contactConfig.description}
              </p>
            </div>

            <ContactForm />
            <ContactQuickLinks />
          </section>

          <aside aria-label="Testimonials" className="flex lg:col-span-7">
            <TestimonialCarousel testimonials={testimonials} />
          </aside>
        </div>
      </FadeIn>
    </div>
  );
}
