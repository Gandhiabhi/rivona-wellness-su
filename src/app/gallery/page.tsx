import { buildPageMetadata } from "@/lib/seo";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata = buildPageMetadata({
  title: "Gallery — Rivona International Spa, Ahmedabad",
  description:
    "An intimate visual tour inside our quiet plaster alcoves, private therapy suites, and botanical tea lounges at Rivona International Spa in Chandkheda, Ahmedabad.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GalleryClient />;
}
