import React, { Suspense } from "react";
import { buildPageMetadata } from "@/lib/seo";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata = buildPageMetadata({
  title: "Experiences & Rituals — Rivona International Spa, Ahmedabad",
  description:
    "Explore our curated spa therapies including Basic Therapy, Premium Therapy, Beauty Therapy, and Couple Therapy at Rivona International Spa.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-44 pb-24">
          <div className="rivona-container text-center text-sm text-[#6E635D]">
            Loading curated experiences...
          </div>
        </div>
      }
    >
      <ServicesClient />
    </Suspense>
  );
}
