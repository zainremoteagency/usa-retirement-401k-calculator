import React from 'react';
import { AD_SLOTS, type AdSlotId } from '../config/ads';

interface AdSlotProps {
  slotId: AdSlotId;
  className?: string;
}

/**
 * Adsterra-compliant lazy-loading ad container:
 * - Clearly labeled "Advertisement"
 * - Reserves min-height to eliminate Cumulative Layout Shift (CLS)
 * - Gracefully hidden in production when no ad snippet is configured
 * - Displays subtle placement guide only during local development
 */
export function AdSlot({ slotId, className = '' }: AdSlotProps) {
  const config = AD_SLOTS[slotId];
  const hasAdCode = config.htmlCode.trim().length > 0;
  const isDev = import.meta.env.DEV;

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const slotBodyRef = React.useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = React.useState(false);

  React.useEffect(() => {
    if (!hasAdCode) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAdCode]);

  React.useEffect(() => {
    if (!hasAdCode || !isNearViewport || !slotBodyRef.current) return;
    const target = slotBodyRef.current;
    target.innerHTML = '';

    // Parse and execute any script tags pasted into src/config/ads.ts safely
    const template = document.createElement('template');
    template.innerHTML = config.htmlCode.trim();
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const scripts = Array.from(fragment.querySelectorAll('script'));

    scripts.forEach((oldScript) => {
      const freshScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => {
        freshScript.setAttribute(attr.name, attr.value);
      });
      if (oldScript.textContent) {
        freshScript.textContent = oldScript.textContent;
      }
      oldScript.parentNode?.replaceChild(freshScript, oldScript);
    });

    target.appendChild(fragment);

    return () => {
      target.innerHTML = '';
    };
  }, [hasAdCode, isNearViewport, config.htmlCode]);

  // In production with no configured ad code, render nothing so users see zero empty boxes.
  if (!hasAdCode && !isDev) {
    return null;
  }

  return (
    <aside
      ref={containerRef}
      aria-label="Advertisement"
      className={`no-print mx-auto w-full ${config.maxWidthClass} ${className}`}
    >
      <div className="flex flex-col items-center">
        <span className="mb-1.5 text-[11px] font-medium tracking-wide text-slate-400">
          Advertisement
        </span>
        <div
          style={{ minHeight: `${config.minHeightPx}px` }}
          className="w-full rounded-lg border border-slate-200 bg-slate-50/80 flex items-center justify-center overflow-hidden"
        >
          {hasAdCode ? (
            <div ref={slotBodyRef} className="w-full flex items-center justify-center" />
          ) : (
            <div className="px-4 py-3 text-center text-xs text-slate-400">
              <p className="font-medium text-slate-500">{config.label}</p>
              <p className="mt-0.5">{config.dimensionsLabel} · Paste Adsterra code in src/config/ads.ts (hidden in prod until set)</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
