import { buildPageMetadata } from "@/lib/seo";
import { HomeClient } from "@/components/HomeClient";

export const metadata = buildPageMetadata({
  title: "Rivona International Spa — Urban Escape in Ahmedabad",
  description:
    "Rivona International Spa is a premium urban wellness destination offering an elegant escape from everyday life through personalized therapies in Chandkheda, Ahmedabad.",
  path: "/",
});

export default function HomePage() {
  return <HomeClient />;
}
