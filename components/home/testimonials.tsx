"use client";

import styles from "./reviews.module.css";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Star, X } from "lucide-react";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import type { Testimonial } from "@/types/testimonial";

type Review = Testimonial & { slug: string; logo: string };

export function Testimonials({ testimonials }: { testimonials: Review[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  useScrollLock(open);
  if (!testimonials.length) return null;

  const featured = testimonials.filter(
    (item, index) =>
      index === testimonials.findIndex((review) => review.slug === item.slug),
  );
  const visible = testimonials.filter(
    (review) => !filter || review.slug === filter,
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-12 md:px-10 md:py-16">
      <div className="mb-8 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl">
          App reviews
        </h2>
        {testimonials.length > featured.length && (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setFilter("");
              dialog.current?.showModal();
              list.current?.scrollTo(0, 0);
              setOpen(true);
            }}
            className="group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium no-underline"
          >
            View all ({testimonials.length}){" "}
            <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </button>
        )}
      </div>
      <ul id="app-reviews" className="grid gap-9 lg:grid-cols-3 lg:gap-12">
        {featured.map((review) => (
          <li
            key={review.slug + review.name}
            className="flex flex-col items-start"
          >
            <div className="flex w-full items-center justify-between gap-3">
              <Link
                href={`/projects/${review.slug}`}
                className="flex items-center gap-3 text-sm font-semibold hover:underline"
              >
                <Image
                  src={review.logo}
                  alt=""
                  width={36}
                  height={36}
                  className="rounded-lg"
                />
                {review.project}
              </Link>
              {review.stars && (
                <span
                  role="img"
                  aria-label={`${review.stars} out of 5 stars`}
                  className="flex gap-0.5"
                >
                  {Array.from({ length: review.stars }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className="size-3 fill-current"
                    />
                  ))}
                </span>
              )}
            </div>
            <blockquote className="mt-4 mb-5 text-[1.0625rem] leading-relaxed tracking-tight">
              “{review.content}”
            </blockquote>
            <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span className="font-medium">{review.name}</span>
              <span className="text-xs text-muted-foreground">
                {review.platform}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby="review-title"
        closedby="any"
        data-lenis-prevent
        onClose={() => setOpen(false)}
        className={`${styles.dialog} mx-auto mt-auto mb-0 max-h-none w-full max-w-none overflow-hidden rounded-t-3xl border-border sm:my-auto sm:w-[min(42rem,94vw)] sm:rounded-3xl sm:border bg-background text-foreground shadow-2xl backdrop:bg-black/45 backdrop:backdrop-blur-sm`}
      >
        <div className="flex h-[90dvh] flex-col sm:h-[min(42rem,85dvh)]">
          <div className="shrink-0 border-b border-border px-4 pt-3 sm:p-7">
            <div className="flex items-center justify-between">
              <h2
                id="review-title"
                className="text-xl font-semibold tracking-tight"
              >
                Google Play reviews
              </h2>
              <button
                type="button"
                aria-label="Close reviews"
                onClick={() => dialog.current?.close()}
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-muted hover:bg-foreground/10"
              >
                <X className="size-5" />
              </button>
            </div>
            <div
              role="group"
              aria-label="Filter by app"
              className="mt-2 flex justify-between sm:mt-4 sm:justify-start sm:gap-2"
            >
              {[{ slug: "", project: "All" }, ...featured].map(
                ({ slug, project }) => (
                  <button
                    key={slug}
                    type="button"
                    aria-pressed={filter === slug}
                    onClick={() => {
                      setFilter(slug);
                      list.current?.scrollTo(0, 0);
                    }}
                    aria-label={project}
                    className="min-h-11 min-w-11 cursor-pointer border-b-2 border-transparent motion-safe:transition-colors text-sm font-medium text-muted-foreground aria-pressed:border-foreground aria-pressed:text-foreground sm:min-h-0 sm:rounded-full sm:border sm:border-border sm:px-3 sm:py-2 sm:text-foreground sm:hover:bg-muted sm:aria-pressed:bg-foreground sm:aria-pressed:text-background"
                  >
                    {slug === "vitb-mess" ? (
                      <>
                        <span className="sm:hidden">VIT Mess</span>
                        <span className="hidden sm:inline">{project}</span>
                      </>
                    ) : (
                      project
                    )}
                  </button>
                ),
              )}
            </div>
          </div>
          <ul
            key={filter}
            ref={list}
            tabIndex={0}
            aria-label="Reviews"
            className={`${styles.reviewList} min-h-0 flex-1 divide-y divide-border overflow-y-auto [scrollbar-gutter:stable] overscroll-contain px-4 pb-[env(safe-area-inset-bottom)] outline-offset-[-3px] sm:px-7 sm:pb-0`}
          >
            {visible.map((review) => (
              <li key={review.slug + review.name} className="py-5 sm:py-6">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.project}
                    </p>
                  </div>
                  <span className="ml-auto flex shrink-0 items-center gap-1 text-sm font-medium">
                    <Star
                      className="size-3.5 fill-current"
                      aria-hidden="true"
                    />
                    {review.stars}/5
                  </span>
                </div>
                <blockquote className="mt-3 text-base leading-relaxed sm:text-[15px]">
                  {review.content}
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </section>
  );
}
