"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  HERO_FALLBACK_POSTER,
  HERO_YOUTUBE_VIDEO_ID,
  SITE_CONFIG,
} from "@/lib/site";

interface YTPlayerInstance {
  mute: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YTPlayerEvent {
  target: YTPlayerInstance;
  data: number;
}

interface YTNamespace {
  Player: new (
    elementId: string,
    options: {
      width?: string | number;
      height?: string | number;
      host?: string;
      videoId: string;
      playerVars?: Record<string, string | number | undefined>;
      events?: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
    __rivonaYtCallbacks?: Array<() => void>;
  }
}

interface HeroVideoBackgroundProps {
  videoId?: string;
}

export function HeroVideoBackground({
  videoId = HERO_YOUTUBE_VIDEO_ID,
}: HeroVideoBackgroundProps) {
  const [videoVisible, setVideoVisible] = useState(false);
  const reactId = useId().replace(/:/g, "");
  const playerElementId = `rivona-hero-yt-${reactId}`;
  const playerRef = useRef<YTPlayerInstance | null>(null);

  const resolvedVideoId =
    videoId && videoId !== "REPLACE_WITH_VIDEO_ID"
      ? videoId
      : "yDBW3uWHqEg";

  useEffect(() => {
    let disposed = false;
    let fadeTimer: number | undefined;
    let loopMonitor: number | undefined;

    const createPlayer = () => {
      if (disposed || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(playerElementId, {
        width: "100%",
        height: "100%",
        host: "https://www.youtube-nocookie.com",
        videoId: resolvedVideoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (disposed) return;
            event.target.mute();
            event.target.playVideo();
          },
          onStateChange: (event) => {
            if (disposed) return;

            // YT.PlayerState.PLAYING === 1
            if (event.data === 1) {
              // Wait until YouTube's transient HUD auto-hides before fading in
              if (fadeTimer === undefined) {
                fadeTimer = window.setTimeout(() => {
                  if (!disposed) setVideoVisible(true);
                }, 2600);
              }

              if (loopMonitor === undefined) {
                loopMonitor = window.setInterval(() => {
                  const p = playerRef.current;
                  if (!p) return;
                  try {
                    const dur = p.getDuration();
                    const cur = p.getCurrentTime();
                    if (dur > 1 && cur >= dur - 0.15) {
                      p.seekTo(0, true);
                      p.playVideo();
                    }
                  } catch {
                    // Ignore transient iframe readiness errors
                  }
                }, 250);
              }
            }

            // YT.PlayerState.ENDED === 0 -> loop cleanly without playlist UI
            if (event.data === 0) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
        },
      });
    };

    const startInit = () => {
      if (disposed) return;
      if (window.YT?.Player) {
        createPlayer();
      } else {
        window.__rivonaYtCallbacks = window.__rivonaYtCallbacks || [];
        window.__rivonaYtCallbacks.push(createPlayer);

        const previousReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof previousReady === "function") previousReady();
          const q = window.__rivonaYtCallbacks || [];
          window.__rivonaYtCallbacks = [];
          q.forEach((cb) => cb());
        };

        const existingScript = document.querySelector(
          'script[src="https://www.youtube.com/iframe_api"]'
        );
        if (!existingScript) {
          const script = document.createElement("script");
          script.src = "https://www.youtube.com/iframe_api";
          script.async = true;
          document.head.appendChild(script);
        }
      }
    };

    // Defer YouTube player setup slightly so route paint completes instantly
    const initTimer = window.setTimeout(startInit, 80);

    return () => {
      disposed = true;
      window.clearTimeout(initTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (loopMonitor !== undefined) window.clearInterval(loopMonitor);
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors on unmount
        }
        playerRef.current = null;
      }
    };
  }, [playerElementId, resolvedVideoId]);

  return (
    <section
      aria-label="Rivona The House Of Wellness | Surat Hero Video"
      className="relative h-[62vh] min-h-[400px] sm:h-screen sm:min-h-[560px] w-full overflow-hidden bg-[#231F1D]"
    >
      <h1 className="sr-only">{SITE_CONFIG.brandName}</h1>

      {/* Instant warm luxury spa poster fallback */}
      <img
        src={HERO_FALLBACK_POSTER}
        alt="Rivona The House Of Wellness serene hallway sanctuary"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Seamless autoplay muted YouTube video layer (container-query cover sizing) */}
      <div
        aria-hidden="true"
        className={`hero-yt-stage absolute inset-0 z-0 overflow-hidden pointer-events-none select-none transition-opacity duration-1000 ease-out ${
          videoVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="hero-yt-cover">
          <div id={playerElementId} className="h-full w-full" />
        </div>
      </div>

      {/* Transparent interaction shield so clicks/taps never trigger YouTube controls */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-transparent"
      />

      {/* Subtle top-only scrim so the transparent navbar stays legible */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-[2] h-36 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(35,31,29,0.58), rgba(35,31,29,0.22) 60%, rgba(35,31,29,0))",
        }}
      />
    </section>
  );
}
