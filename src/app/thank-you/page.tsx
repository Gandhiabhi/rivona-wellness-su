import { buildPageMetadata } from "@/lib/seo";
import { ThankYouClient } from "@/components/ThankYouClient";

export const metadata = buildPageMetadata({
  title: "Thank You — Rivona International Spa, Ahmedabad",
  description:
    "Your reservation request has been received by Rivona International Spa. Our concierge team will confirm your session shortly.",
  path: "/thank-you",
});

export default function ThankYouPage() {
  return <ThankYouClient />;
}
