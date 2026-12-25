"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const links = [
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Education", href: "/education" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  // The menu is open only for the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuOpen = openOn === pathname;
  const isActive = (href: string) => pathname === href || (href === "/work" && pathname.startsWith("/work"));

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 40);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? "border-line bg-night/75 backdrop-blur-xl" : "border-transparent"}`}>
      <div className="wrap flex h-[74px] items-center gap-3">
        <Link href="/" className="mr-auto text-[17px] font-semibold">
          Owen Battis
        </Link>

        <nav className="hidden items-center gap-1 text-sm lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`mx-3 border-b-2 py-1 transition-colors ${isActive(link.href) ? "border-sun text-ink" : "border-transparent text-ink/75 hover:text-ink"}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpenOn(menuOpen ? null : pathname)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-line lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block h-0.5 w-5 bg-ink transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-5 bg-ink transition ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-5 bg-ink transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <nav className="t-up flex flex-col gap-1 border-t border-line px-5 py-4 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpenOn(null)}
              className={`rounded-xl px-4 py-3 ${isActive(link.href) ? "bg-white/10 text-ink" : "text-mut"}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
