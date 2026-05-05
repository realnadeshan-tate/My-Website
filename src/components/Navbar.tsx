"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("#")[0]) && href.split("#")[0] !== "/";
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[999] h-[68px] flex items-center px-8 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-black/[0.07]"
            : "bg-transparent"
        }`}
      >
        <div className="w-full max-w-[1200px] mx-auto flex items-center justify-between">
          {/* Logo — script/cursive feel via serif italic */}
          {pathname === "/" ? (
            <button
              onClick={scrollToTop}
              className="font-serif italic text-[22px] font-normal text-[#111827] hover:opacity-80 transition-opacity duration-200"
            >
              {SITE.name}
            </button>
          ) : (
            <a
              href="/"
              className="font-serif italic text-[22px] font-normal text-[#111827] hover:opacity-80 transition-opacity duration-200"
            >
              {SITE.name}
            </a>
          )}

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {NAV_LINKS.filter(l => l.label !== "Services").map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-[15px] transition-colors duration-200 ${
                    isActive(link.href)
                      ? "text-[#111827] font-medium"
                      : "text-[#6b7280] hover:text-[#111827]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white transition-all duration-200 hover:bg-[#2d4080] hover:-translate-y-px"
              style={{ boxShadow: "0 4px 14px rgba(30,45,90,0.25)" }}
            >
              Get In Touch
            </a>

            <button
              className="md:hidden flex flex-col gap-[5px] p-1"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={`block w-[22px] h-[2px] bg-[#111827] rounded-sm transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block w-[22px] h-[2px] bg-[#111827] rounded-sm transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-[22px] h-[2px] bg-[#111827] rounded-sm transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[68px] left-0 right-0 z-[998] bg-white border-b border-black/[0.08] px-8 py-6 flex flex-col gap-5 md:hidden"
            style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.10)" }}
          >
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}
                className={`text-[16px] transition-colors duration-200 ${isActive(link.href) ? "text-[#111827] font-medium" : "text-[#6b7280] hover:text-[#111827]"}`}
              >
                {link.label}
              </a>
            ))}
            <a href="/contact"
              className="self-start inline-flex items-center gap-2 px-6 py-2.5 rounded-[12px] text-[14px] font-medium bg-[#1e2d5a] text-white mt-1"
            >
              Get In Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
