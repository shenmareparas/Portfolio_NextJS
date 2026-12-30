import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { expertise } from "@/data/expertise";
import { projectIndex } from "@/data/projects";

export function Expertise() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-8 md:px-10 md:py-16">
      <h2 className="mb-4 md:mb-8 text-3xl font-bold tracking-tighter sm:text-4xl">
        Expertise
      </h2>
      <div className="border-b border-border">
        {expertise.map(({ title, tools, description, project }) => {
          const example = projectIndex.find(({ slug }) => slug === project);
          const projectName =
            project === "chess"
              ? "Chess"
              : project === "play-store-ai-review"
                ? "Review Desk"
                : example?.title;
          return (
            <article
              key={project}
              className="relative grid grid-cols-[2.5rem_1fr] items-center gap-x-3 gap-y-2 border-t border-border py-5 md:grid-cols-[12rem_1fr_10rem] md:gap-5 md:py-8 lg:grid-cols-[16rem_1fr_13rem] lg:gap-10"
            >
              <div className="col-start-2 pr-5 md:col-auto md:pr-0">
                <h3 className="text-base font-semibold min-[360px]:text-lg lg:text-xl tracking-tight">
                  {title}
                </h3>
                <p className="mt-0.5 text-xs md:mt-2 md:text-sm text-muted-foreground">
                  {tools}
                </p>
              </div>
              <p className="hidden md:block leading-relaxed text-muted-foreground">
                {description}
              </p>
              {example && (
                <Link
                  href={`/projects/${project}`}
                  className="group col-span-2 pl-[3.25rem] text-sm font-medium no-underline after:absolute after:inset-0 md:col-auto md:grid md:min-h-11 md:grid-cols-[2.25rem_1fr_auto] md:items-center md:gap-3 md:pl-0 md:after:hidden"
                >
                  {example.logo && (
                    <Image
                      src={example.logo}
                      alt=""
                      width={34}
                      height={34}
                      className="absolute top-6 left-0 size-10 rounded-xl md:static md:size-9 md:rounded-lg"
                    />
                  )}
                  <span>{projectName}</span>
                  <span className="font-normal leading-relaxed text-muted-foreground md:hidden">
                    {" · "}
                    {example.description}
                  </span>
                  <ArrowUpRight className="absolute top-6 right-0 size-4 shrink-0 md:static motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
