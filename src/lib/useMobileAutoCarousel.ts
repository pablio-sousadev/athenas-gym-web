'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseMobileAutoCarouselOptions {
  itemCount: number;
  initialIndex?: number;
  intervalMs?: number;
  align?: 'center' | 'start';
  getAnnouncement?: (index: number, total: number) => string;
}

export function useMobileAutoCarousel({
  itemCount,
  initialIndex = 0,
  intervalMs = 3800,
  align = 'center',
  getAnnouncement,
}: UseMobileAutoCarouselOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const pendingTargetRef = useRef<number | null>(null);
  const settledIdxRef = useRef<number>(initialIndex);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoAdvanceCountRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [announcement, setAnnouncement] = useState<string>('');
  const [isUserPaused, setIsUserPaused] = useState<boolean>(false);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);

  const computeClosestIndex = useCallback((): number => {
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth + 8) {
      return initialIndex;
    }

    const referencePoint =
      align === 'center'
        ? track.scrollLeft + track.clientWidth / 2
        : track.scrollLeft + 24;

    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((item, idx) => {
      if (!item) return;
      const itemPoint =
        align === 'center'
          ? item.offsetLeft + item.offsetWidth / 2
          : item.offsetLeft;
      const distance = Math.abs(referencePoint - itemPoint);
      if (distance < minDistance) {
        minDistance = distance;
        closest = idx;
      }
    });

    return closest;
  }, [align, initialIndex]);

  const scrollToIndex = useCallback(
    (index: number, behavior?: ScrollBehavior, announce = false) => {
      const track = trackRef.current;
      const item = itemRefs.current[index];
      if (!track || !item) return;
      if (track.scrollWidth <= track.clientWidth + 8) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const resolvedBehavior: ScrollBehavior =
        behavior ?? (prefersReduced ? 'auto' : 'smooth');

      pendingTargetRef.current = resolvedBehavior === 'smooth' ? index : null;
      setActiveIndex(index);

      const targetLeft =
        align === 'center'
          ? item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2
          : item.offsetLeft - 20;

      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: resolvedBehavior,
      });

      if (announce && getAnnouncement) {
        settledIdxRef.current = index;
        setAnnouncement(getAnnouncement(index, itemCount));
      }
    },
    [align, getAnnouncement, itemCount]
  );

  // Position initial slide on mount if mobile scrollable
  useEffect(() => {
    if (initialIndex === 0) return;
    const rafId = window.requestAnimationFrame(() => {
      const track = trackRef.current;
      const item = itemRefs.current[initialIndex];
      if (!track || !item) return;
      if (track.scrollWidth > track.clientWidth + 8) {
        const targetLeft =
          align === 'center'
            ? item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2
            : item.offsetLeft - 20;
        track.scrollLeft = Math.max(0, targetLeft);
        setActiveIndex(initialIndex);
        settledIdxRef.current = initialIndex;
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [align, initialIndex]);

  // Track visibility so autoplay only runs while the carousel is in the viewport
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Sync active marker on scroll (rAF-throttled) and settle on scrollend (with fallback)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    const supportsScrollEnd = 'onscrollend' in window;

    const handleSettle = () => {
      pendingTargetRef.current = null;
      if (track.scrollWidth <= track.clientWidth + 8) return;
      const settled = computeClosestIndex();
      setActiveIndex((prev) => (prev === settled ? prev : settled));
      if (settled !== settledIdxRef.current) {
        settledIdxRef.current = settled;
        if (getAnnouncement) {
          setAnnouncement(getAnnouncement(settled, itemCount));
        }
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null && !rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (track.scrollWidth <= track.clientWidth + 8) return;
          const closest = computeClosestIndex();
          setActiveIndex((prev) => (prev === closest ? prev : closest));
        });
      }

      if (!supportsScrollEnd) {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(handleSettle, 150);
      }
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettle, { passive: true });
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettle);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [computeClosestIndex, getAnnouncement, itemCount]);

  // Mobile-only autoplay interval (respects reduced motion, visibility, user interaction & pause button)
  useEffect(() => {
    if (itemCount <= 1 || isUserPaused || isInteracting || !isInView) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const maxAutoAdvances = itemCount * 2;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || document.hidden) return;
      // Only auto-advance when the track is horizontally scrollable (mobile layout)
      if (track.scrollWidth <= track.clientWidth + 8) return;

      if (autoAdvanceCountRef.current >= maxAutoAdvances) {
        setIsUserPaused(true);
        return;
      }

      autoAdvanceCountRef.current += 1;
      const current = computeClosestIndex();
      const next = (current + 1) % itemCount;
      scrollToIndex(next, 'smooth', false);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [
    computeClosestIndex,
    intervalMs,
    isInView,
    isInteracting,
    isUserPaused,
    itemCount,
    scrollToIndex,
  ]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTemporarily = useCallback(() => {
    pendingTargetRef.current = null;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsInteracting(true);
  }, []);

  const resumeAfterDelay = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 3500);
  }, []);

  const handlePrev = useCallback(() => {
    setIsUserPaused(true);
    pauseTemporarily();
    const prevIdx = activeIndex === 0 ? itemCount - 1 : activeIndex - 1;
    scrollToIndex(prevIdx, undefined, true);
  }, [activeIndex, itemCount, pauseTemporarily, scrollToIndex]);

  const handleNext = useCallback(() => {
    setIsUserPaused(true);
    pauseTemporarily();
    const nextIdx = (activeIndex + 1) % itemCount;
    scrollToIndex(nextIdx, undefined, true);
  }, [activeIndex, itemCount, pauseTemporarily, scrollToIndex]);

  const handleSelect = useCallback(
    (idx: number) => {
      setIsUserPaused(true);
      pauseTemporarily();
      scrollToIndex(idx, undefined, true);
    },
    [pauseTemporarily, scrollToIndex]
  );

  const togglePause = useCallback(() => {
    setIsUserPaused((prev) => !prev);
  }, []);

  const interactionHandlers = {
    onTouchStart: pauseTemporarily,
    onTouchEnd: resumeAfterDelay,
    onMouseEnter: pauseTemporarily,
    onMouseLeave: resumeAfterDelay,
    onFocusCapture: pauseTemporarily,
    onBlurCapture: resumeAfterDelay,
  };

  return {
    trackRef,
    itemRefs,
    activeIndex,
    announcement,
    isUserPaused,
    togglePause,
    handlePrev,
    handleNext,
    handleSelect,
    interactionHandlers,
  };
}
