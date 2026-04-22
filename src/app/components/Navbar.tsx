"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border-subtle ">
        <div className="container">
          <nav className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img src="Logo.png" alt="Nexcent" className="h-8 w-auto" />
            </Link>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-8 list-none">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[--color-text-secondary] text-sm font-medium hover:text-[--color-text-primary] transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-4">
              <Link
                href="/contact"
                className="hidden md:inline-flex btn-primary text-sm"
              >
                Register Now →
              </Link>

              {/* Hamburger — mobile only */}
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="flex md:hidden flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="block w-[22px] h-[2px] bg-[--color-text-primary] rounded-full transition-all duration-300"
                    style={{
                      transform: menuOpen
                        ? i === 0
                          ? "translateY(7px) rotate(45deg)"
                          : i === 2
                            ? "translateY(-7px) rotate(-45deg)"
                            : "scaleX(0)"
                        : "none",
                      opacity: menuOpen && i === 1 ? 0 : 1,
                    }}
                  />
                ))}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 top-[72px] bg-white z-40 flex flex-col px-6 py-8 gap-6 transition-transform duration-300 md:hidden ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-2xl text-[--color-text-primary] border-b border-[--color-border-subtle] pb-5 hover:text-[--color-primary] transition-colors"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="btn-primary self-start mt-4"
          >
            Register Now →
          </Link>
        </div>
      </header>
    </>
  );
}
