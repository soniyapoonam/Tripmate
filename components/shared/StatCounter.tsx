"use client";

import { useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

import { cn } from "@/utils/cn";

export interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
}

export function StatCounter({ value, suffix = "", label, className }: StatCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.floor(value * progress));
      if (progress < 1) requestAnimationFrame(tick);
    };

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <p className="text-3xl font-bold text-primary md:text-4xl">
        {display.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-paragraph md:text-base">{label}</p>
    </div>
  );
}
