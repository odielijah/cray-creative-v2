"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import TransitionLink from "@/app/(marketing)/components/shared/transition-link";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import Logo from "@/app/(marketing)/components/shared/logo";

const logoSize = "h-11 w-auto";

const rightLinksData = [
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/studio" },
  { label: "Merch", href: "/merch" },
  { label: "Contact", href: "/contact" },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function RightLinks() {
  const pathname = usePathname();

  return (
    <div className="hidden items-center justify-end gap-9 md:flex">
      {rightLinksData.map((link) => (
        <TransitionLink
          key={link.href}
          href={link.href}
          aria-current={isActive(pathname, link.href) ? "page" : undefined}
          className="pointer-events-auto aria-[current=page]:italic"
        >
          {link.label}
        </TransitionLink>
      ))}
    </div>
  );
}

const MobileMenu = ({ onClose }: { onClose: () => void }) => {
  const pathname = usePathname();

  return (
    <motion.div
      id="mobile-menu"
      className="fixed inset-0 z-98 flex flex-col justify-center bg-background px-6 md:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="flex flex-col items-center gap-2">
        {rightLinksData.map((link, index) => (
          <motion.div
            key={link.href}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.1 + index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <TransitionLink
              href={link.href}
              onClick={onClose}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className="block font-heading text-7xl uppercase leading-[0.85] aria-[current=page]:text-pink-500"
            >
              {link.label}
            </TransitionLink>
          </motion.div>
        ))}
      </nav>
    </motion.div>
  );
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (menuOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [menuOpen, lenis]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed z-120 flex min-h-14 w-full items-center py-5 text-white mix-blend-difference">
        <nav className="flex w-full items-center justify-between px-4 md:px-6">
          <div className="flex items-center justify-start gap-[5vw]">
            <div className="invisible w-13" aria-hidden>
              <Logo className={logoSize} />
            </div>
          </div>

          <RightLinks />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="pointer-events-auto -m-2 p-2 md:hidden"
          >
            {menuOpen ? (
              <X className="h-7 w-7" strokeWidth={1.5} />
            ) : (
              <Menu className="h-7 w-7" strokeWidth={1.5} />
            )}
          </button>
        </nav>
      </header>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-121">
        <div className="flex min-h-14 w-full items-center px-6 py-5">
          <TransitionLink
            href="/"
            onClick={closeMenu}
            className="pointer-events-auto w-13"
          >
            <Logo className={logoSize} />
          </TransitionLink>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
}
