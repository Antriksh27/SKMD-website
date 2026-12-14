"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { SparklesCore } from "@/components/ui/sparkles";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EllipsisVertical } from "lucide-react";

interface CompareProps {
  firstImage?: string;
  secondImage?: string;
  className?: string;
  firstImageClassName?: string;
  secondImageClassname?: string;
  firstImageStyle?: React.CSSProperties;
  secondImageStyle?: React.CSSProperties;
  showLabels?: boolean;
  initialSliderPercentage?: number;
  slideMode?: "hover" | "drag";
  showHandlebar?: boolean;
  autoplay?: boolean;
  autoplayDuration?: number;
}
export const Compare = ({
  firstImage = "",
  secondImage = "",
  className,
  firstImageClassName,
  secondImageClassname,
  firstImageStyle,
  secondImageStyle,
  showLabels = false,
  initialSliderPercentage = 50,
  slideMode = "hover",
  showHandlebar = true,
  autoplay = false,
  autoplayDuration = 5000,
}: CompareProps) => {
  const [sliderXPercent, setSliderXPercent] = useState(initialSliderPercentage);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const touchSessionRef = useRef<{
    startX: number;
    startY: number;
    axis: "x" | "y" | null;
    moved: boolean;
  }>({ startX: 0, startY: 0, axis: null, moved: false });

  const [, setIsMouseOver] = useState(false);

  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoplay = useCallback(() => {
    if (!autoplay) return;

    const startTime = Date.now();
    const animate = () => {
      const elapsedTime = Date.now() - startTime;
      const progress =
        (elapsedTime % (autoplayDuration * 2)) / autoplayDuration;
      const percentage = progress <= 1 ? progress * 100 : (2 - progress) * 100;

      setSliderXPercent(percentage);
      autoplayRef.current = setTimeout(animate, 16); // ~60fps
    };

    animate();
  }, [autoplay, autoplayDuration]);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearTimeout(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  const updateSliderFromClientX = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = (x / rect.width) * 100;
    requestAnimationFrame(() => {
      setSliderXPercent(Math.max(0, Math.min(100, percent)));
    });
  }, []);

  function mouseEnterHandler() {
    setIsMouseOver(true);
    stopAutoplay();
  }

  function mouseLeaveHandler() {
    setIsMouseOver(false);
    if (slideMode === "hover") {
      setSliderXPercent(initialSliderPercentage);
    }
    if (slideMode === "drag") {
      setIsDragging(false);
    }
    startAutoplay();
  }

  const handleStart = useCallback(
    (_clientX: number) => {
      if (slideMode === "drag") {
        setIsDragging(true);
      }
    },
    [slideMode]
  );

  const handleEnd = useCallback(() => {
    if (slideMode === "drag") {
      setIsDragging(false);
    }
  }, [slideMode]);

  const handleMove = useCallback(
    (clientX: number) => {
      if (slideMode === "hover" || (slideMode === "drag" && isDragging)) {
        updateSliderFromClientX(clientX);
      }
    },
    [slideMode, isDragging, updateSliderFromClientX]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => handleStart(e.clientX),
    [handleStart]
  );
  const handleMouseUp = useCallback(() => handleEnd(), [handleEnd]);
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => handleMove(e.clientX),
    [handleMove]
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (autoplay) return;
      const touch = e.touches[0];
      touchSessionRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        axis: null,
        moved: false,
      };
      stopAutoplay();
      setIsDragging(true);
    },
    [autoplay, stopAutoplay]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (autoplay) return;
      const touch = e.touches[0];
      const session = touchSessionRef.current;
      const dx = touch.clientX - session.startX;
      const dy = touch.clientY - session.startY;

      if (session.axis === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        session.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      }

      if (session.axis === "x") {
        session.moved = true;
        updateSliderFromClientX(touch.clientX);
      }
    },
    [autoplay, updateSliderFromClientX]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (autoplay) return;
      const session = touchSessionRef.current;
      if (!session.moved && session.axis === null && e.changedTouches[0]) {
        updateSliderFromClientX(e.changedTouches[0].clientX);
      }
      setIsDragging(false);
    },
    [autoplay, updateSliderFromClientX]
  );

  return (
    <div
      ref={sliderRef}
      className={cn("w-[400px] h-[400px] overflow-hidden touch-pan-y select-none", className)}
      style={{
        position: "relative",
        cursor: slideMode === "drag" ? "grab" : "col-resize",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={mouseLeaveHandler}
      onMouseEnter={mouseEnterHandler}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={handleTouchMove}
    >
      <AnimatePresence initial={false}>
        <motion.div
          className="h-full w-px absolute top-0 m-auto z-30 bg-gradient-to-b from-transparent from-[5%] to-[95%] via-indigo-500 to-transparent"
          style={{
            left: `${sliderXPercent}%`,
            top: "0",
            zIndex: 40,
          }}
          transition={{ duration: 0 }}
        >
          <div className="w-36 h-full [mask-image:radial-gradient(100px_at_left,white,transparent)] absolute top-1/2 -translate-y-1/2 left-0 bg-gradient-to-r from-indigo-400 via-transparent to-transparent z-20 opacity-50" />
          <div className="w-10 h-1/2 [mask-image:radial-gradient(50px_at_left,white,transparent)] absolute top-1/2 -translate-y-1/2 left-0 bg-gradient-to-r from-cyan-400 via-transparent to-transparent z-10 opacity-100" />
          <div className="hidden md:block w-10 h-3/4 top-1/2 -translate-y-1/2 absolute -right-10 [mask-image:radial-gradient(100px_at_left,white,transparent)]">
            <MemoizedSparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={150}
              className="w-full h-full"
              particleColor="#FFFFFF"
            />
          </div>
          {showHandlebar && (
            <div className="h-7 w-7 sm:h-6 sm:w-6 rounded-full sm:rounded-md top-1/2 -translate-y-1/2 bg-white z-30 -right-3.5 sm:-right-3 absolute flex items-center justify-center shadow-md border border-black/10">
              <EllipsisVertical className="h-4 w-4 text-black" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="overflow-hidden w-full h-full relative z-20 pointer-events-none">
        <AnimatePresence initial={false}>
          {firstImage ? (
            <motion.div
              className="absolute inset-0 z-20 rounded-2xl flex-shrink-0 w-full h-full select-none overflow-hidden"
              style={{
                clipPath: `inset(0 ${100 - sliderXPercent}% 0 0)`,
              }}
              transition={{ duration: 0 }}
            >
              <img
                alt="Before treatment"
                src={firstImage}
                style={firstImageStyle}
                className={cn(
                  "absolute inset-0 z-20 rounded-2xl flex-shrink-0 w-full h-full select-none",
                  firstImageClassName
                )}
                draggable={false}
              />
              {showLabels && (
                <span className="absolute top-3 left-3 z-30 bg-black/55 text-white/95 px-2.5 py-1 text-[9px] font-heading uppercase tracking-[0.2em] rounded-full backdrop-blur-sm">
                  Before
                </span>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence initial={false}>
        {secondImage ? (
          <div className="absolute inset-0 z-[19] rounded-2xl w-full h-full select-none overflow-hidden pointer-events-none">
            <motion.img
              style={secondImageStyle}
              className={cn(
                "absolute top-0 left-0 z-[19] rounded-2xl w-full h-full select-none",
                secondImageClassname
              )}
              alt="After treatment"
              src={secondImage}
              draggable={false}
            />
            {showLabels && (
              <span className="absolute top-3 right-3 z-20 bg-black/55 text-white/95 px-2.5 py-1 text-[9px] font-heading uppercase tracking-[0.2em] rounded-full backdrop-blur-sm">
                After
              </span>
            )}
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

const MemoizedSparklesCore = React.memo(SparklesCore);
