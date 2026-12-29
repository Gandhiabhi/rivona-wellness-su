"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/lib/site";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const EXPERIENCE_LINKS = [
  {
    label: "Basic Therapy",
    href: "/services?category=BASIC+THERAPY",
  },
  {
    label: "Premium Therapy",
    href: "/services?category=PREMIUM+THERAPY",
  },
  {
    label: "Beauty Therapy",
    href: "/services?category=BEAUTY+THERAPY",
  },
  {
    label: "Couple Therapy",
    href: "/services?category=COUPLE+THERAPY",
  },
];

export function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpOpen, setMobileExpOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const routes = ["/", "/about", "/services", "/gallery", "/contact"];
    const timer = window.setTimeout(() => {
      routes.forEach((route) => {
        if (route !== pathname) {
          router.prefetch(route);
        }
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [pathname, router]);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const transparentOverHero = isHome && !scrolled;

  const navLinkClass = (active: boolean) =>
    `relative text-[13px] font-bold tracking-[0.15em] uppercase transition-colors duration-300 ${
      transparentOverHero
        ? active
          ? "text-[#E3CBAB] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
          : "text-white hover:text-[#E3CBAB] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
        : active
        ? "text-[#A8645A]"
        : "text-[#231F1D] hover:text-[#A8645A]"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparentOverHero
            ? "bg-transparent border-b border-transparent py-3.5"
            : "bg-white/95 backdrop-blur-md border-b border-[#EFE6DA] py-2.5 shadow-[0_4px_24px_rgba(35,31,29,0.06)]"
        }`}
      >
        <div className="rivona-container flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label={SITE_CONFIG.brandName}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C17B70]"
          >
            <BrandLogo variant={transparentOverHero ? "light" : "dark"} />
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            <Link href="/" prefetch={true} className={navLinkClass(pathname === "/")}>
              Home
            </Link>
            <Link href="/about" prefetch={true} className={navLinkClass(pathname === "/about")}>
              About
            </Link>

            {/* Experiences Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="inline-flex items-center gap-1">
                <Link
                  href="/services"
                  prefetch={true}
                  className={navLinkClass(pathname === "/services")}
                >
                  Experiences
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Experiences Menu"
                  aria-expanded={dropdownOpen}
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className={`p-1 transition-colors duration-300 ${
                    transparentOverHero
                      ? "text-white hover:text-[#E3CBAB] drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
                      : "text-[#231F1D] hover:text-[#A8645A]"
                  }`}
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="absolute left-0 top-full pt-3 w-56"
                  >
                    <div className="rounded-2xl border border-[#EFE6DA] bg-white/95 backdrop-blur-md p-2 shadow-[0_20px_45px_rgba(35,31,29,0.1)]">
                      {EXPERIENCE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDropdownOpen(false)}
                          className="block rounded-xl px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#231F1D] transition-colors duration-200 hover:bg-[#FBF8F4] hover:text-[#C17B70]"
                        >
                          {item.label}
                        </Link>
                      ))}
                      <div className="my-1.5 border-t border-[#EFE6DA]" />
                      <Link
                        href="/services"
                        onClick={() => setDropdownOpen(false)}
                        className="block rounded-xl px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#C17B70] transition-colors hover:bg-[#FBF8F4]"
                      >
                        View All 26 Rituals →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/gallery"
              prefetch={true}
              className={navLinkClass(pathname === "/gallery")}
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              prefetch={true}
              className={navLinkClass(pathname === "/contact")}
            >
              Contact
            </Link>
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C17B70] px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase text-white transition-all duration-300 hover:bg-[#A8645A] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C17B70]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Book Appointment</span>
            </a>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className={`inline-flex lg:hidden items-center justify-center rounded-full p-2.5 border transition-colors ${
                transparentOverHero
                  ? "border-white/40 text-white hover:bg-white/15"
                  : "border-[#DFC7A9] text-[#231F1D] hover:bg-[#FBF8F4]"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#231F1D]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: "100%" }}
              transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
              aria-label="Mobile Navigation Drawer"
              className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white border-l border-[#EFE6DA] flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#EFE6DA]">
                  <Link href="/" onClick={() => setMobileOpen(false)}>
                    <BrandLogo variant="dark" showSubline={false} />
                  </Link>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full p-2 border border-[#EFE6DA] text-[#231F1D] hover:bg-[#FBF8F4]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-2">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-3 font-display text-2xl transition-colors ${
                      pathname === "/"
                        ? "text-[#C17B70] bg-[#FBF8F4]"
                        : "text-[#231F1D] hover:bg-[#FBF8F4]"
                    }`}
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-3 font-display text-2xl transition-colors ${
                      pathname === "/about"
                        ? "text-[#C17B70] bg-[#FBF8F4]"
                        : "text-[#231F1D] hover:bg-[#FBF8F4]"
                    }`}
                  >
                    About
                  </Link>

                  {/* Experiences Accordion */}
                  <div className="rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-3 hover:bg-[#FBF8F4] rounded-xl">
                      <Link
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        className={`font-display text-2xl ${
                          pathname === "/services"
                            ? "text-[#C17B70]"
                            : "text-[#231F1D]"
                        }`}
                      >
                        Experiences
                      </Link>
                      <button
                        type="button"
                        aria-label="Expand Experiences categories"
                        aria-expanded={mobileExpOpen}
                        onClick={() => setMobileExpOpen((prev) => !prev)}
                        className="p-2 text-[#6E635D] hover:text-[#C17B70]"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-300 ${
                            mobileExpOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {mobileExpOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="overflow-hidden pl-4 pr-2"
                        >
                          <div className="flex flex-col gap-1 border-l border-[#E3CBAB] pl-4 py-2">
                            {EXPERIENCE_LINKS.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#6E635D] hover:text-[#C17B70]"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="/gallery"
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-3 font-display text-2xl transition-colors ${
                      pathname === "/gallery"
                        ? "text-[#C17B70] bg-[#FBF8F4]"
                        : "text-[#231F1D] hover:bg-[#FBF8F4]"
                    }`}
                  >
                    Gallery
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-3 font-display text-2xl transition-colors ${
                      pathname === "/contact"
                        ? "text-[#C17B70] bg-[#FBF8F4]"
                        : "text-[#231F1D] hover:bg-[#FBF8F4]"
                    }`}
                  >
                    Contact
                  </Link>
                </nav>
              </div>

              <div className="pt-6 border-t border-[#EFE6DA] space-y-4">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C17B70] px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#A8645A]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Book Appointment</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-full border border-[#E3CBAB] bg-[#FBF8F4] px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#231F1D] hover:border-[#C17B70]"
                >
                  Reserve Your Experience
                </Link>
                <p className="text-center text-xs text-[#6E635D]">
                  {SITE_CONFIG.hours}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
