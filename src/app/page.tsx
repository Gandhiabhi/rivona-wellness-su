import { buildPageMetadata } from "@/lib/seo";
import { HomeClient } from "@/components/HomeClient";

export const metadata = buildPageMetadata({
  title: "Rivona The House Of Wellness | Surat — Urban Escape in Vesu",
  description:
    "Rivona The House Of Wellness | Surat is a premium urban wellness destination offering an elegant escape from everyday life through personalized therapies in Vesu, Surat.",
  path: "/",
});

export default function HomePage() {
  return <HomeClient />;
}
