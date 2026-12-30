import React from 'react';
import { AD_SLOTS, type AdSlotId } from '../config/ads';

interface AdSlotProps {
  slotId: AdSlotId;
  className?: string;
}

export function AdSlot({ slotId, className = '' }: AdSlotProps) {
  const config = AD_SLOTS[slotId];
  const hasAdCode = config.htmlCode.trim().length > 0;
  const containerRef = React.useRef<HTMLElement | null>(null);
  const slotBodyRef = React.useRef<HTMLDivElement | null>(null);
  const [isNearViewport, setIsNearViewport] = React.useState(false);
  const [filled, setFilled] = React.useState(false);

  React.useEffect(() => {
    if (!hasAdCode) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') { setIsNearViewport(true); return; }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { setIsNearViewport(true); observer.disconnect(); }
    }, { rootMargin: '200px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAdCode]);

  React.useEffect(() => {
    if (!hasAdCode || !isNearViewport || !slotBodyRef.current) return;
    const target = slotBodyRef.current;
    target.innerHTML = '';
    const template = document.createElement('template');
    template.innerHTML = config.htmlCode.trim();
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    Array.from(fragment.querySelectorAll('script')).forEach((oldScript) => {
      const freshScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => freshScript.setAttribute(attr.name, attr.value));
      if (oldScript.textContent) freshScript.textContent = oldScript.textContent;
      oldScript.parentNode?.replaceChild(freshScript, oldScript);
    });
    target.appendChild(fragment);
    const check = () => {
      if (target.querySelector('img, a, iframe, ins, video, canvas, object, embed')) { setFilled(true); return true; }
      return false;
    };
    const timer = window.setInterval(() => { if (check()) window.clearInterval(timer); }, 500);
    const stop = window.setTimeout(() => window.clearInterval(timer), 30000);
    return () => { window.clearInterval(timer); window.clearTimeout(stop); target.innerHTML = ''; };
  }, [hasAdCode, isNearViewport, config.htmlCode]);

  if (!hasAdCode) return null;
  return (
    <aside ref={containerRef} aria-label="Advertisement" className={`no-print mx-auto w-full max-w-full overflow-hidden ${config.maxWidthClass} ${className}`} style={filled ? undefined : { height: 0, margin: 0, padding: 0, opacity: 0, pointerEvents: 'none' }}>
      <div className="flex flex-col items-center max-w-full overflow-hidden">
        <span className="mb-1.5 text-[11px] font-medium tracking-wide text-slate-400">Advertisement</span>
        <div ref={slotBodyRef} className="w-full max-w-full flex items-center justify-center overflow-hidden" />
      </div>
    </aside>
  );
}
