import React, { Suspense } from "react";
import { buildPageMetadata } from "@/lib/seo";
import { ContactClient } from "@/components/ContactClient";

export const metadata = buildPageMetadata({
  title: "Plan Your Visit — Rivona International Spa, Ahmedabad",
  description:
    "Reserve your personalized spa experience at Rivona International Spa in Chandkheda, Ahmedabad. Open daily from 11:00 AM to 9:00 PM.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-44 pb-24">
          <div className="rivona-container text-center text-sm text-[#6E635D]">
            Loading reservation sanctuary...
          </div>
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
