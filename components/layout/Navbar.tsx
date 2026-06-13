"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MobileDrawer from "@/components/layout/MobileDrawer";
import ThemeToggle from "@/components/layout/ThemeToggle";
import SearchBar from "@/components/search/SearchBar";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function HamburgerButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl glass lg:hidden"
    >
      <motion.span
        className="block h-0.5 w-5 rounded-full bg-foreground"
        animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="block h-0.5 w-5 rounded-full bg-foreground"
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="block h-0.5 w-5 rounded-full bg-foreground"
        animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2 }}
      />
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 w-full">
        <div className="gradient-border">
          <nav
            className={cn(
              "glass mx-auto flex h-16 max-w-7xl items-center justify-between",
              "px-4 sm:px-6 lg:px-8",
            )}
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight sm:text-2xl"
            >
              Aither{" "}
              <span className="gradient-text">Stack</span>
            </Link>

            <div className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-active={isActive}
                    className="nav-link text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <SearchBar variant="desktop" />
              </div>
              <ThemeToggle />
              <HamburgerButton
                isOpen={drawerOpen}
                onClick={() => setDrawerOpen((prev) => !prev)}
              />
            </div>
          </nav>
        </div>
      </header>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
