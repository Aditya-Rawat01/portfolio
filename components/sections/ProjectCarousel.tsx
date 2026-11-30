"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type TouchEvent as ReactTouchEvent } from "react";
import { showcaseProjects } from "@/content/project-showcase";

const CYCLE_MS = 6500;

export function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const resetTimerRef = useRef(false);
  const pointerDown = useRef(false);
  const activeProject = showcaseProjects[activeIndex];

  const move = useCallback((direction: number) => {
    elapsedRef.current = 0;
    resetTimerRef.current = true;
    setActiveIndex((index) => (index + direction + showcaseProjects.length) % showcaseProjects.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState !== "visible");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => setReducedMotion(motionQuery.matches);
    onVisibility();
    onMotionChange();
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (hovered || focused || interacting || hidden || reducedMotion) return;
    if (resetTimerRef.current) {
      elapsedRef.current = 0;
      resetTimerRef.current = false;
    }
    const startedAt = Date.now();
    const elapsedAtStart = elapsedRef.current;
    let completed = false;
    const interval = window.setInterval(() => {
      const elapsed = elapsedAtStart + Date.now() - startedAt;
      if (elapsed >= CYCLE_MS) {
        completed = true;
        elapsedRef.current = 0;
        setProgress(0);
        setActiveIndex((index) => (index + 1) % showcaseProjects.length);
      } else {
        elapsedRef.current = elapsed;
        setProgress(elapsed / CYCLE_MS);
      }
    }, 50);
    return () => {
      window.clearInterval(interval);
      if (!completed) {
        if (resetTimerRef.current) {
          elapsedRef.current = 0;
          resetTimerRef.current = false;
        } else {
          elapsedRef.current = Math.min(CYCLE_MS, elapsedAtStart + Date.now() - startedAt);
        }
      }
    };
  }, [activeIndex, focused, hidden, hovered, interacting, reducedMotion]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const handleTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    touchStart.current = event.changedTouches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: ReactTouchEvent<HTMLElement>) => {
    const end = event.changedTouches[0]?.clientX;
    if (touchStart.current !== null && end !== undefined) {
      const delta = end - touchStart.current;
      if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
    }
    touchStart.current = null;
  };

  return <section className="section-wrap content-section work-section" id="work">
    <div className="section-heading"><div><p className="eyebrow">Selected work <span className="mono">/ 02</span></p><h2>Things I&apos;ve built.</h2></div><p className="section-note">A few projects, each with a problem worth getting curious about.</p></div>
    <div className="showcase" tabIndex={0} role="group" aria-label="Selected projects carousel" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => setFocused(!pointerDown.current && event.target instanceof HTMLAnchorElement)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}
      onKeyDown={handleKeyDown} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}
      onPointerDown={() => { pointerDown.current = true; setInteracting(true); }} onPointerUp={() => { pointerDown.current = false; setInteracting(false); setFocused(false); }} onPointerCancel={() => { pointerDown.current = false; setInteracting(false); setFocused(false); }}>
      <div className="showcase-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})`, transitionDuration: reducedMotion ? "0ms" : "100ms" }} /></div>
      <div className="showcase-main" key={activeProject.id}>
        <div className={`showcase-image showcase-image-${activeProject.id}`}>
          <Image key={activeProject.id} src={activeProject.image} alt={activeProject.imageAlt} fill sizes="(max-width: 760px) calc(100vw - 40px), 616px" quality={90} />
        </div>
        <article className="showcase-info" aria-label={`${activeProject.title} project`}>
          <div className="showcase-meta"><span>PROJECT</span><span className="showcase-position">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(showcaseProjects.length).padStart(2, "0")}</span></div>
          <h3>{activeProject.title}</h3>
          <p className="showcase-description">{activeProject.description}</p>
          <ul className="showcase-highlights">{activeProject.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="showcase-stack" aria-label="Technology stack">{activeProject.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
          <div className="showcase-links">
            {activeProject.demoUrl && <a href={activeProject.demoUrl} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={15} /></a>}
            {activeProject.repoUrl && <a href={activeProject.repoUrl} target="_blank" rel="noreferrer">GitHub <Github size={15} /></a>}
          </div>
        </article>
      </div>
      <div className="showcase-controls"><p>Use the arrows to explore the projects</p><div><button type="button" onClick={() => move(-1)} aria-label="Previous project"><ArrowLeft size={17} /></button><button type="button" onClick={() => move(1)} aria-label="Next project"><ArrowRight size={17} /></button></div></div>
    </div>
  </section>;
}
