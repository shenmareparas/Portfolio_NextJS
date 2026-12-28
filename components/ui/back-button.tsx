"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigation } from "@/components/providers/navigation-provider";
import { useMobileHaptics } from "@/hooks/use-mobile-haptics";

interface BackButtonProps {
  children: React.ReactNode;
  className?: string;
  href: string;
}

export function BackButton({ children, className, href }: BackButtonProps) {
  const router = useRouter();
  const { previousPath } = useNavigation();
  const haptic = useMobileHaptics();

  const handleBack = (e: React.MouseEvent) => {
    haptic.trigger("light");
    if (
      previousPath === href &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      router.back();
    }
  };

  return (
    <Button
      asChild
      variant="ghost"
      className={cn("pl-0 hover:bg-transparent hover:text-primary", className)}
    >
      <Link href={href} scroll={false} onClick={handleBack}>
        {children}
      </Link>
    </Button>
  );
}
