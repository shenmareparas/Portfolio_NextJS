interface NavItem {
  readonly name: string;
  readonly href: string;
}

export const primaryNavItems: readonly NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const NAV_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
};

export const NAV_EASE = [0.22, 1, 0.36, 1] as const;
export const NAV_EXIT_EASE = [0.4, 0, 0.2, 1] as const;

export const NAV_FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
