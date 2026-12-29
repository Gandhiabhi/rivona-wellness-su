import React from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, Youtube, Facebook } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/lib/site";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experiences", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Sitemap", href: "/sitemap.html" },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF5F2] border-t border-[#EADCD6] text-[#231F1D]">
      <div className="rivona-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" layout="footer" />
            </Link>
            <p className="max-w-md text-sm sm:text-[15px] font-medium leading-relaxed text-[#231F1D]">
              An elegant urban escape in Surat — personalised therapies
              rooted in earth-inspired Shiv Dharati wellness.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rivona The House Of Wellness | Surat on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B591] bg-white text-[#231F1D] shadow-2xs transition-colors hover:border-[#C17B70] hover:bg-[#C17B70] hover:text-white"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rivona The House Of Wellness | Surat on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B591] bg-white text-[#231F1D] shadow-2xs transition-colors hover:border-[#C17B70] hover:bg-[#C17B70] hover:text-white"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rivona The House Of Wellness | Surat on YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4B591] bg-white text-[#231F1D] shadow-2xs transition-colors hover:border-[#C17B70] hover:bg-[#C17B70] hover:text-white"
              >
                <Youtube className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-3 space-y-5">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#A8645A]">
              Explore
            </p>
            <ul className="space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[15px] font-semibold text-[#231F1D] transition-colors hover:text-[#A8645A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Reserve Column */}
          <div className="md:col-span-4 space-y-5">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#A8645A]">
              Visit &amp; Reserve
            </p>
            <ul className="space-y-4 text-sm sm:text-[15px] font-semibold text-[#231F1D]">
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 shrink-0 text-[#A8645A] mt-0.5" />
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-[#A8645A] transition-colors"
                >
                  {SITE_CONFIG.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 shrink-0 text-[#A8645A]" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-[#A8645A] transition-colors font-bold text-[#231F1D]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 shrink-0 text-[#A8645A]" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="break-all hover:text-[#A8645A] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4.5 w-4.5 shrink-0 text-[#A8645A]" />
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A8645A] transition-colors"
                >
                  {SITE_CONFIG.social.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#EADCD6] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs sm:text-[13px] font-semibold text-[#231F1D]">
          <p>© {currentYear} {SITE_CONFIG.brandName}.</p>
          <p>{SITE_CONFIG.hours}</p>
          <p>Designed and developed by Gandhi Media Solutions</p>
        </div>
      </div>
    </footer>
  );
}
