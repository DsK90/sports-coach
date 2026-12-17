"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LegalFooterLinks } from "@/components/LegalFooterLinks";

const TABS = [
  { href: "/dashboard", label: "Heute", icon: "today" },
  { href: "/programs", label: "Programme", icon: "programs" },
  { href: "/progress", label: "Fortschritt", icon: "progress" },
  { href: "/profile", label: "Profil", icon: "profile" },
] as const;

type IconName = (typeof TABS)[number]["icon"];

function isTabActive(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === "/dashboard";
  }
  if (href === "/profile") {
    return (
      pathname.startsWith("/profile") ||
      pathname.startsWith("/history") ||
      pathname.startsWith("/settings") ||
      pathname.startsWith("/credits") ||
      pathname.startsWith("/workspace")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isWorkoutFocus(pathname: string) {
  return pathname.startsWith("/workout");
}

function NavIcon({ name }: { name: IconName }) {
  const common = {
    className: "h-6 w-6",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "today") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5v3M16 3.5v3M4 10h16" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    );
  }
  if (name === "programs") {
    return (
      <svg {...common}>
        <path d="M8 6h12M8 12h12M8 18h12" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </svg>
    );
  }
  if (name === "progress") {
    return (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 15v-3M12 15V8M16 15v-5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19.2c1.4-3 3.6-4.4 6.5-4.4s5.1 1.4 6.5 4.4" />
    </svg>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const focus = isWorkoutFocus(pathname);

  if (focus) {
    return (
      <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
        <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-3 pb-8">{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
      <header className="hidden md:flex sticky top-0 z-20 h-14 items-center gap-2 border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur px-6">
        <Link
          href="/dashboard"
          className="mr-4 inline-flex items-center gap-2 font-semibold text-emerald-400"
        >
          <Image
            src="/favicon-32x32.png"
            alt=""
            width={18}
            height={18}
            className="rounded-[3px]"
          />
          Sports Coach
        </Link>
        <nav className="flex items-center gap-1" aria-label="Hauptnavigation">
          {TABS.map((tab) => {
            const active = isTabActive(pathname, tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm ${
                  active
                    ? "bg-neutral-800 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-5 pb-28 md:pb-10">{children}</main>

      <footer className="hidden md:block border-t border-neutral-800/80 px-4 py-4 mt-auto">
        <LegalFooterLinks />
      </footer>

      <nav
        className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t border-neutral-800 bg-neutral-950/95 backdrop-blur pb-[env(safe-area-inset-bottom)]"
        aria-label="Hauptnavigation"
      >
        <ul className="grid grid-cols-4">
          {TABS.map((tab) => {
            const active = isTabActive(pathname, tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
                    active ? "text-emerald-400" : "text-neutral-500"
                  }`}
                >
                  <NavIcon name={tab.icon} />
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
