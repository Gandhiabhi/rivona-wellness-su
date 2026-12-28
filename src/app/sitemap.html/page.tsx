import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICE_CATEGORIES, getServicesByCategory } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Sitemap — Rivona The House Of Wellness | Surat",
  description:
    "Explore all pages, therapy categories, and spa rituals available at Rivona The House Of Wellness | Surat in Vesu, Surat.",
  path: "/sitemap.html",
});

const MAIN_PAGES = [
  { label: "Home", href: "/" },
  { label: "About & Philosophy", href: "/about" },
  { label: "Experiences & Rituals", href: "/services" },
  { label: "Sanctuary Gallery", href: "/gallery" },
  { label: "Plan Your Visit / Contact", href: "/contact" },
];

export default function SitemapHtmlPage() {
  return (
    <section className="bg-white pt-36 pb-24 md:pt-44 md:pb-28">
      <div className="rivona-container max-w-5xl">
        <div className="border-b border-[#EFE6DA] pb-10 mb-12">
          <p className="eyebrow">SITE DIRECTORY</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-normal text-[#231F1D]">
            {SITE_CONFIG.brandName} — Sitemap
          </h1>
          <p className="mt-3 text-base text-[#6E635D]">
            {SITE_CONFIG.address} · {SITE_CONFIG.hours}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-7">
            <h2 className="font-display text-2xl text-[#231F1D] mb-4">
              Main Pages
            </h2>
            <ul className="space-y-2.5">
              {MAIN_PAGES.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="text-sm text-[#6E635D] hover:text-[#C17B70] transition-colors"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#EFE6DA] bg-[#FBF8F4] p-7">
            <h2 className="font-display text-2xl text-[#231F1D] mb-4">
              Therapy Categories
            </h2>
            <ul className="space-y-2.5">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/services?category=${encodeURIComponent(category)}`}
                    className="text-sm text-[#6E635D] hover:text-[#C17B70] transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICE_CATEGORIES.map((category) => {
            const items = getServicesByCategory(category);
            return (
              <div
                key={category}
                className="rounded-3xl border border-[#EFE6DA] bg-white p-7"
              >
                <p className="eyebrow">{category}</p>
                <ul className="mt-4 space-y-2">
                  {items.map((service) => (
                    <li
                      key={service.slug}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <Link
                        href={`/services?service=${service.slug}`}
                        className="text-[#231F1D] hover:text-[#C17B70] transition-colors"
                      >
                        {service.title}
                      </Link>
                      <span className="text-xs text-[#6E635D]">
                        {service.priceSummary}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
