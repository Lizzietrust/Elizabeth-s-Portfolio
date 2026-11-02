"use client";
import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

type NavItem = {
  name: string;
  link: string;
  icon?: React.ReactNode;
};

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: NavItem[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    const previous = scrollYProgress.getPrevious();
    if (typeof previous !== "number") return;

    if (current < 0.05) {
      setVisible(false);
    } else {
      setVisible(current - previous < 0); // show only when scrolling up
    }
  });

  // Close the menu on Escape or when the viewport grows to desktop size
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMobileMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [isMobileMenuOpen]);

  // Keep the bar on screen while the mobile menu is open
  const show = visible || isMobileMenuOpen;

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={{ opacity: 0, y: -100 }}
        animate={{ y: show ? 0 : -100, opacity: show ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "flex max-w-fit fixed top-4 md:top-10 inset-x-0 mx-auto px-4 md:px-10 py-3 md:py-5 border border-[#1E293B] rounded-full bg-[#0F172A]/80 backdrop-blur-md shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] items-center justify-center space-x-1 md:space-x-4",
          className,
        )}
      >
        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="md:hidden p-2 rounded-md text-[#94A3B8] hover:text-[#C17B4D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C17B4D]"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <div className="w-5 flex flex-col space-y-1">
            <span
              className={`block h-0.5 w-5 bg-current transform transition duration-300 ease-in-out ${
                isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-current transition duration-300 ease-in-out ${
                isMobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-current transform transition duration-300 ease-in-out ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            />
          </div>
        </button>

        {/* Desktop navigation items */}
        <div className="hidden md:flex items-center space-x-4">
          {navItems.map((navItem, idx) => (
            <Link
              key={`link-${idx}`}
              href={navItem.link}
              className="relative text-[#94A3B8] items-center flex space-x-1 hover:text-[#C17B4D] transition-colors duration-200"
            >
              {navItem.icon && (
                <span className="hidden sm:block">{navItem.icon}</span>
              )}
              <span className="text-sm cursor-pointer">{navItem.name}</span>
            </Link>
          ))}
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 bg-black/50 z-[4999] mt-16"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              exit={{ y: -20 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0F172A] border border-[#1E293B] rounded-b-2xl shadow-lg py-4"
              onClick={(e) => e.stopPropagation()}
            >
              {navItems.map((navItem, idx) => (
                <Link
                  key={`mobile-link-${idx}`}
                  href={navItem.link}
                  className="flex items-center px-6 py-3 text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#C17B4D] transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {navItem.icon && <span className="mr-3">{navItem.icon}</span>}
                  <span>{navItem.name}</span>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
