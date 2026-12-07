"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  ["/", "Dashboard"],
  ["/today", "Today"],
  ["/quiz", "Flashcards"],
  ["/questions", "Question bank"],
  ["/dsa", "DSA"],
  ["/topics", "Topics"],
  ["/intro", "Intro practice"],
  ["/mocks", "Mocks"],
  ["/weak", "Weak spots"],
  ["/settings", "Settings"],
] as const;

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href) || (href === "/today" && path.startsWith("/day")));

  return (
    <>
      <header className="top">
        <div className="top-in">
          <Link href="/" className="brand">30-Day Prep</Link>
          <nav className="nav" aria-label="Main">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap">{mounted ? children : <div className="loading">Loading your progress…</div>}</main>
    </>
  );
}
