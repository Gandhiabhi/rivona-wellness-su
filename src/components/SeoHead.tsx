"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/lib/site";

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
}

/**
 * Client-side fallback title/canonical synchronizer complementing Next.js
 * server Metadata exports across client-interactive routes.
 */
export function SeoHead({ title, description, path = "" }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && path) {
      canonical.setAttribute("href", `${SITE_CONFIG.url}${path}`);
    }
  }, [title, description, path]);

  return null;
}
