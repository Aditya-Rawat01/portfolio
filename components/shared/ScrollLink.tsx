"use client";

import type { MouseEvent, ReactNode } from "react";

export function ScrollLink({
  target,
  children,
  className,
  onClick,
  "aria-label": ariaLabel,
}: {
  target: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const destination = document.getElementById(target);
    if (destination) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      destination.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
    onClick?.();
  };

  return <a href={`#${target}`} className={className} aria-label={ariaLabel} onClick={handleClick}>{children}</a>;
}
