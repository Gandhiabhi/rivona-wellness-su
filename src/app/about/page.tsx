import { buildPageMetadata } from "@/lib/seo";
import { AboutClient } from "@/components/AboutClient";

export const metadata = buildPageMetadata({
  title: "Our Philosophy & Story — Rivona International Spa, Ahmedabad",
  description:
    "Explore Our Philosophy of thoughtful care, quiet comfort, attention to detail, and wellness with purpose at Rivona International Spa in Ahmedabad.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutClient />;
}
