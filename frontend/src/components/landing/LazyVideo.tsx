import React, { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Only attaches video source and plays when near/inside the viewport,
 * pausing automatically when scrolled off-screen to avoid GPU/bandwidth contention.
 */
export const LazyVideo: React.FC<LazyVideoProps> = ({
  src,
  poster,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setActivated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActivated(true);
            videoRef.current?.play().catch(() => {
              /* ignore autoplay rejection */
            });
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { rootMargin: '200px 0px', threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activated && videoRef.current) {
      videoRef.current.play().catch(() => {
        /* ignore autoplay rejection */
      });
    }
  }, [activated]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <video
        ref={videoRef}
        src={activated ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload={activated ? 'metadata' : 'none'}
        className={className}
      />
    </div>
  );
};
