"use client";

import { useEffect, useRef, useState } from 'react';

/**
 * Keeps a dense, desktop-style widget readable on very small screens: when the available width is below
 * `minWidth`, the content is laid out at `minWidth` and scaled down to fit, instead of being squeezed
 * until its labels and charts overlap. At or above `minWidth` it renders normally.
 */
export default function FitWidth({ minWidth = 520, children }: { minWidth?: number; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const el = outer.current;
    const content = inner.current;
    if (!el || !content) return;
    // Sizes come from ResizeObserver entries, so nothing is read from the layout directly (no forced reflow),
    // and the first observation is delivered before the first paint (no visible jump).
    let w = 0;
    let h = 0;
    const apply = () => {
      const s = w > 0 && w < minWidth ? w / minWidth : 1;
      setScale(s);
      setHeight(s < 1 ? h * s : undefined);
    };
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === el) w = entry.contentRect.width;
        else h = entry.contentRect.height;
      }
      apply();
    });
    ro.observe(el);
    ro.observe(content);
    return () => ro.disconnect();
  }, [minWidth]);

  const scaled = scale < 1;
  return (
    <div ref={outer} style={scaled ? { height, overflow: 'hidden' } : undefined}>
      <div
        ref={inner}
        style={scaled ? { width: minWidth, transform: `scale(${scale})`, transformOrigin: 'top left' } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
