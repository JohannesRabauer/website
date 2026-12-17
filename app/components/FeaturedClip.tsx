"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/basePath";

/**
 * Looping, muted preview clip over a poster image.
 * The video is only loaded once the card scrolls into view, pauses when it
 * leaves, and is skipped entirely for visitors who prefer reduced motion.
 */
export default function FeaturedClip({
  poster,
  webm,
  mp4,
}: {
  poster: string;
  webm: string;
  mp4: string;
}) {
  const reducedMotion = useReducedMotion();
  const holderRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setLoaded(true);
      },
      { threshold: 0.25 },
    );
    observer.observe(holder);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) {
      video.play().catch(() => {
        /* autoplay refused: the poster stays visible */
      });
    } else {
      video.pause();
    }
  }, [inView, loaded]);

  return (
    <div ref={holderRef} className="absolute inset-0">
      <Image
        src={poster}
        alt=""
        fill
        priority
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
      />
      {loaded && !reducedMotion && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
        >
          <source src={withBasePath(webm)} type="video/webm" />
          <source src={withBasePath(mp4)} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
