'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Play } from 'lucide-react';

export interface InstagramVideoData {
  url: string;
  title?: string;
  caption?: string;
}

export interface VideoSectionProps {
  title?: string;
  subtitle?: string;
  videos: (string | InstagramVideoData)[];
}

/**
 * Normalizes an Instagram reel or post URL into a clean /embed/ URL.
 */
export function getInstagramEmbedUrl(inputUrl: string): string {
  try {
    const urlObj = new URL(inputUrl);
    // Path could be /reel/ID/ or /p/ID/
    const parts = urlObj.pathname.split('/').filter(Boolean);
    const typeIndex = parts.findIndex((p) => p === 'reel' || p === 'p');

    if (typeIndex !== -1 && parts[typeIndex + 1]) {
      const type = parts[typeIndex];
      const id = parts[typeIndex + 1];
      return `https://www.instagram.com/${type}/${id}/embed/`;
    }

    // Fallback: strip query and append /embed/
    const cleanPath = urlObj.pathname.replace(/\/+$/, '');
    return `https://www.instagram.com${cleanPath}/embed/`;
  } catch {
    return inputUrl;
  }
}

/**
 * Gets clean public URL for the "Watch on Instagram" link
 */
export function getInstagramCleanUrl(inputUrl: string): string {
  try {
    const urlObj = new URL(inputUrl);
    const parts = urlObj.pathname.split('/').filter(Boolean);
    const typeIndex = parts.findIndex((p) => p === 'reel' || p === 'p');
    if (typeIndex !== -1 && parts[typeIndex + 1]) {
      return `https://www.instagram.com/${parts[typeIndex]}/${parts[typeIndex + 1]}/`;
    }
    return `https://www.instagram.com${urlObj.pathname.replace(/\/+$/, '')}/`;
  } catch {
    return inputUrl;
  }
}

export function InstagramEmbed({
  url,
  title,
  caption,
  className = '',
}: {
  url: string;
  title?: string;
  caption?: string;
  className?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isReloading, setIsReloading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showReplayOverlay, setShowReplayOverlay] = useState(false);

  const embedUrl = getInstagramEmbedUrl(url);
  const cleanUrl = getInstagramCleanUrl(url);
  const isReel = url.includes('/reel/');

  const handleReplay = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setIsReloading(true);
    setShowReplayOverlay(false);
    setHasInteracted(false);
    setReloadKey((prev) => prev + 1);
    setTimeout(() => setIsReloading(false), 350);
  };

  // Detect when user clicks on the iframe player
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    const handleWindowBlur = () => {
      // If the active element is now the iframe, the user clicked into the video
      if (document.activeElement === iframeRef.current) {
        setHasInteracted(true);
        // After 14 seconds (standard reel play duration), show the replay overlay
        // so clicking the video card resets and replays instead of redirecting
        timer = setTimeout(() => {
          setShowReplayOverlay(true);
        }, 12000);
      }
    };

    window.addEventListener('blur', handleWindowBlur);
    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      if (timer) clearTimeout(timer);
    };
  }, [reloadKey]);

  return (
    <div
      className={`group relative flex flex-col bg-white rounded-lg border border-accent/15 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden ${className}`}
    >
      {/* Header */}
      {title && (
        <div className="px-4 sm:px-5 py-3 border-b border-accent/10 bg-pearl/40 flex items-center justify-between gap-2">
          <h4 className="text-xs sm:text-sm font-medium text-foreground line-clamp-1">{title}</h4>
          <button
            type="button"
            onClick={handleReplay}
            title="Reset and replay video on page"
            className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-foreground/50 hover:text-accent p-1.5 transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isReloading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      )}

      {/* Video Container */}
      <div className="relative w-full bg-pearl/30 flex items-center justify-center overflow-hidden">
        <iframe
          ref={iframeRef}
          key={reloadKey}
          src={embedUrl}
          className={`w-full border-0 transition-opacity duration-300 ${
            isReloading ? 'opacity-20' : 'opacity-100'
          } ${isReel ? 'h-[460px] sm:h-[520px] md:h-[580px]' : 'h-[400px] sm:h-[460px] md:h-[500px]'}`}
          title={title || 'Dr. Shrea Kapoor on Instagram'}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          scrolling="no"
          sandbox="allow-scripts allow-same-origin allow-presentation"
        />

        {/* Floating Replay Button when user has started watching */}
        {hasInteracted && !showReplayOverlay && (
          <button
            type="button"
            onClick={handleReplay}
            className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/75 hover:bg-black text-white text-xs font-medium backdrop-blur-md border border-white/20 shadow-lg transition-all hover:scale-105 cursor-pointer animate-fade-in"
            title="Click to replay video from beginning"
          >
            <RotateCcw className="w-3.5 h-3.5 text-accent" />
            <span>Replay Video</span>
          </button>
        )}

        {/* Full-Screen End Overlay: Intercepts clicks when video ends so clicking replays in-place */}
        {showReplayOverlay && (
          <div
            onClick={handleReplay}
            className="absolute inset-0 z-30 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white cursor-pointer transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-accent/90 hover:bg-accent flex items-center justify-center shadow-2xl transition-transform transform hover:scale-110 mb-3">
              <RotateCcw className="w-8 h-8 text-background" />
            </div>
            <p className="text-base font-medium tracking-wide mb-1">Click Anywhere to Replay</p>
            <p className="text-xs text-white/70 font-light max-w-xs">
              Watch this clinical video again directly on this page
            </p>
          </div>
        )}
      </div>

      {/* Footer & Controls */}
      <div className="p-4 flex flex-col justify-between gap-3 border-t border-accent/10 bg-white">
        {caption && (
          <p className="text-xs text-foreground/70 font-light line-clamp-2 leading-relaxed">
            {caption}
          </p>
        )}

        <div className="flex items-center justify-between gap-3 pt-1 border-t border-accent/5">
          <button
            type="button"
            onClick={handleReplay}
            title="Reload and watch again without leaving the website"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-bold text-foreground hover:text-accent transition-all py-1.5 px-3.5 rounded-full border border-accent/20 bg-pearl/60 hover:bg-pearl cursor-pointer shadow-xs"
          >
            <RotateCcw className={`w-3.5 h-3.5 text-accent ${isReloading ? 'animate-spin' : ''}`} />
            <span>Replay Video</span>
          </button>

          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-foreground/60 hover:text-accent transition-colors py-1.5 px-3 rounded-full hover:bg-accent/5"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function InstagramVideoSection({
  title = "Clinical Insights & Video Guides",
  subtitle = "Evidence-based dermatological education with Dr. Shrea Kapoor.",
  videos,
}: VideoSectionProps) {
  if (!videos || videos.length === 0) return null;

  const normalizedVideos: InstagramVideoData[] = videos.map((v) =>
    typeof v === 'string' ? { url: v } : v
  );

  return (
    <section className="py-14 sm:py-16 lg:py-24 bg-pearl/30 border-t border-accent/10">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
              Expert Education
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-foreground mb-3">{title}</h2>
          {subtitle && (
            <p className="text-foreground/70 text-sm sm:text-base font-light leading-relaxed">{subtitle}</p>
          )}
        </div>

        {normalizedVideos.length === 1 && (
          <div className="max-w-sm mx-auto">
            <InstagramEmbed
              url={normalizedVideos[0].url}
              title={normalizedVideos[0].title}
              caption={normalizedVideos[0].caption}
            />
          </div>
        )}

        {normalizedVideos.length === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {normalizedVideos.map((item, idx) => (
              <InstagramEmbed
                key={idx}
                url={item.url}
                title={item.title}
                caption={item.caption}
              />
            ))}
          </div>
        )}

        {normalizedVideos.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {normalizedVideos.map((item, idx) => (
              <InstagramEmbed
                key={idx}
                url={item.url}
                title={item.title}
                caption={item.caption}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
