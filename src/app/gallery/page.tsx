import { buildPageMetadata } from "@/lib/seo";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata = buildPageMetadata({
  title: "Gallery — Rivona The House Of Wellness | Surat",
  description:
    "An intimate visual tour inside our quiet plaster alcoves, private therapy suites, and botanical tea lounges at Rivona The House Of Wellness | Surat in Vesu, Surat.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GalleryClient />;
}
