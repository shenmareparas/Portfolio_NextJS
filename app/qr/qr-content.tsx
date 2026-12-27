"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  FileDown,
  Globe,
  Mail,
  Phone,
  Share2,
  UserPlus,
} from "lucide-react";
import { siWhatsapp } from "simple-icons";
import type { HapticInput } from "web-haptics";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { RenderedIcon } from "@/components/ui/rendered-icon";
import { SimpleIconComponent } from "@/components/ui/simple-icon";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import {
  createBadgeTextures,
  type BadgeTextures,
} from "@/components/about/lanyard-textures";

const Lanyard = dynamic(
  () => import("@/components/ui/lanyard").then((m) => m.Lanyard),
  { ssr: false },
);

const EMPTY_SUBSCRIBE = () => () => {};

export function QrContent() {
  const haptic = useMobileHaptics();
  const mounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const [textures, setTextures] = useState<BadgeTextures | null>(null);
  const [savedContact, setSavedContact] = useState(false);
  const [sharedLink, setSharedLink] = useState(false);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sharedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
      if (sharedTimerRef.current) clearTimeout(sharedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;
    let cancelled = false;
    createBadgeTextures().then((result) => {
      if (!cancelled) setTextures(result);
    });
    return () => {
      cancelled = true;
    };
  }, [mounted]);

  const triggerHaptic = (type: HapticInput = "light") => {
    haptic.trigger(type);
  };

  const generateVCard = () => {
    triggerHaptic("success");
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${profile.fullName}`,
      `TITLE:${profile.title}`,
      `EMAIL:${profile.email}`,
      `TEL:${profile.phone}`,
      "URL:https://shenmareparas.tech",
      "END:VCARD",
    ].join("\n");

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.name}_Contact.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setSavedContact(true);
    if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    savedTimerRef.current = setTimeout(() => setSavedContact(false), 2000);
  };

  const handleShare = async () => {
    const shareUrl = "https://shenmareparas.tech";
    if (navigator.share) {
      triggerHaptic("light");
      try {
        await navigator.share({
          title: profile.fullName,
          text: `${profile.fullName} — ${profile.title}`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }

    triggerHaptic("success");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        throw new Error("Clipboard unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.left = "-999999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        triggerHaptic("error");
      }
      textarea.remove();
    }

    setSharedLink(true);
    if (sharedTimerRef.current) clearTimeout(sharedTimerRef.current);
    sharedTimerRef.current = setTimeout(() => setSharedLink(false), 2000);
  };

  return (
    <div className="relative flex min-h-svh w-full flex-col items-center justify-between px-6 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] overflow-x-clip">
      {/* Subtle top-left interaction hint */}
      <p
        aria-hidden="true"
        className="pointer-events-none fixed left-4 top-[max(1.5rem,calc(env(safe-area-inset-top,0px)+0.5rem))] z-10 text-[11px] font-mono tracking-wider text-muted-foreground whitespace-nowrap"
      >
        Drag · Tap to flip
      </p>

      {/* Subtle top-right utility controls */}
      <div className="fixed right-4 top-[max(1rem,env(safe-area-inset-top,0px))] z-50 flex items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share contact card"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-background/70 text-foreground ring-1 ring-border/50 backdrop-blur-md transition-[background-color,transform] hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {sharedLink ? (
            <Check className="h-4 w-4 text-primary" aria-hidden="true" />
          ) : (
            <Share2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
        <ThemeSwitcher className="h-10 w-10 bg-background/70 ring-1 ring-border/50 backdrop-blur-md" />
      </div>

      {/* Interactive 3D ID Lanyard (on top, full viewport height so stretching never clips) */}
      <div
        className="absolute inset-x-0 top-0 z-20 h-[100svh] w-full select-none"
        role="img"
        aria-label={`Interactive 3D developer badge for ${profile.fullName}. Drag to swing or tap to flip.`}
      >
        {textures && (
          <Lanyard
            frontImage={textures.front}
            backImage={textures.back}
            strapImage={textures.strap}
            cardColor="#fafafa"
            strapColor="#111113"
            finish="glossy"
            metal="silver"
            orientation="portrait"
            cornerRadius={0.28}
            size={0.46}
            strapLength={0.18}
            strapWidth={0.65}
            anchor="center"
            breeze={0.4}
            interactive
            intro
          />
        )}
      </div>

      {/* Foreground spacer + above-the-fold hero (ID card, name, title, 3 quick actions) */}
      <div className="pointer-events-none relative z-30 flex min-h-svh w-full max-w-sm flex-col justify-end pb-5">
        <section
          aria-label="Profile"
          className="flex flex-col items-center text-center"
        >
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
            {profile.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            {profile.title}
          </p>

          {/* Quick Contact Dock */}
          <div className="pointer-events-auto mt-6 flex w-full items-center justify-center gap-5">
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              onClick={() => triggerHaptic("medium")}
              className="group flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium">Call</span>
            </a>

            <a
              href={`https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${profile.name}, I found your contact card and would love to connect!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerHaptic("medium")}
              className="group flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <SimpleIconComponent icon={siWhatsapp} className="h-5 w-5" />
              </span>
              <span className="text-xs font-medium">WhatsApp</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              onClick={() => triggerHaptic("medium")}
              className="group flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium">Email</span>
            </a>

            <button
              type="button"
              onClick={generateVCard}
              className="group flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {savedContact ? (
                  <Check className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <UserPlus className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <span className="text-xs font-medium">
                {savedContact ? "Saved" : "Save"}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerHaptic("light");
              document
                .getElementById("qr-more-links")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            aria-label="Scroll to more links"
            className="pointer-events-auto mt-6 flex flex-col items-center gap-0.5 text-[11px] font-medium tracking-wider text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full px-3 py-1"
          >
            <span>More links</span>
            <ChevronDown
              className="h-4 w-4 animate-bounce"
              aria-hidden="true"
            />
          </button>
        </section>
      </div>

      {/* Below-the-fold links revealed on scroll */}
      <div
        id="qr-more-links"
        className="pointer-events-none relative z-10 flex w-full max-w-sm flex-col justify-between gap-7 pt-6"
      >
        <div className="space-y-7">
          {/* Primary & Secondary CTAs */}
          <section
            aria-label="Main links"
            className="pointer-events-auto space-y-2.5"
          >
            <Link
              href="/"
              onClick={() => triggerHaptic("medium")}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-4 text-primary-foreground shadow-sm transition-[opacity,transform] hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span className="text-[15px] font-semibold">Explore My Work</span>
            </Link>

            <a
              href={profile.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerHaptic("medium")}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-muted px-6 py-4 text-foreground transition-[background-color,transform] hover:bg-muted/80 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span className="text-[15px] font-semibold">My Resume</span>
            </a>
          </section>

          {/* Social Links List */}
          <section
            aria-label="Social links"
            className="pointer-events-auto border-t border-border/50 pt-1"
          >
            <ul className="divide-y divide-border/40">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => triggerHaptic("light")}
                    className="group flex w-full items-center justify-between py-4 px-1 text-foreground transition-colors hover:text-primary active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
                  >
                    <span className="flex items-center gap-3.5">
                      <RenderedIcon
                        icon={social.icon}
                        className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary"
                      />
                      <span className="text-[15px] font-medium">
                        {social.name}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <p className="text-center text-xs tracking-wide text-muted-foreground">
          shenmareparas.tech
        </p>
      </div>
    </div>
  );
}
