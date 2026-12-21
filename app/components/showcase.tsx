"use client";

import { useEffect, useRef } from "react";

import Card from "@/app/components/card";
import { PROJECTS } from "@/app/constants/projects";

// Three copies: the middle one is home, with a spare on each side so the
// banner can be scrolled in either direction without reaching an end.
const COPIES = [0, 1, 2];
const HOME_COPY = 1;

const SPEED = 40; // Auto-scroll speed in pixels per second
const RESUME_DELAY = 1200; // Wait after the last manual scroll, in ms
const DRAG_THRESHOLD = 5; // Pixels of movement before a click becomes a drag

export default function Showcase() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovering = false;
    let touching = false;
    let dragging = false;
    let dragged = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let lastManualScroll = -Infinity;
    let lastFrame = 0;
    let frame = 0;

    // Distance from one copy of the slides to the next.
    const setWidth = () =>
      (track.children[PROJECTS.length] as HTMLElement).offsetLeft -
      (track.children[0] as HTMLElement).offsetLeft;

    // Tracked separately because browsers may round scrollLeft.
    let position = setWidth() * HOME_COPY;
    track.scrollLeft = position;
    let applied = track.scrollLeft;

    const moveTo = (value: number) => {
      position = value;
      track.scrollLeft = value;
      applied = track.scrollLeft;
    };

    const tick = (now: number) => {
      const elapsed = Math.min(now - lastFrame, 50);
      lastFrame = now;

      const width = setWidth();
      const manual =
        touching || dragging || now - lastManualScroll < RESUME_DELAY;
      const atEnd =
        track.scrollLeft <= 1 ||
        track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;

      // Jump back to the identical home copy, but not in the middle of a
      // gesture unless there is nothing left to scroll.
      if (!dragging && (!manual || atEnd)) {
        if (position < width * HOME_COPY) moveTo(position + width);
        else if (position >= width * (HOME_COPY + 1)) moveTo(position - width);
      }

      const focused = track.querySelector(":focus-visible") !== null;
      if (!manual && !hovering && !focused && !reducedMotion.matches) {
        moveTo(position + (SPEED * elapsed) / 1000);
      }

      frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (Math.abs(track.scrollLeft - applied) <= 1) return; // Our own move
      position = applied = track.scrollLeft;
      lastManualScroll = performance.now();
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onPointerLeave = () => {
      hovering = false;
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      lastManualScroll = performance.now();
    };

    // Touch and trackpads scroll natively; a plain mouse drags.
    const onPointerDown = (event: PointerEvent) => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      dragStartX = event.clientX;
      dragStartScroll = track.scrollLeft;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const distance = event.clientX - dragStartX;
      if (Math.abs(distance) > DRAG_THRESHOLD) dragged = true;
      if (dragged) moveTo(dragStartScroll - distance);
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      if (dragged) lastManualScroll = performance.now();
    };
    // Don't open a project at the end of a drag.
    const onClick = (event: MouseEvent) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    };
    const onDragStart = (event: DragEvent) => event.preventDefault();

    const controller = new AbortController();
    const { signal } = controller;
    track.addEventListener("scroll", onScroll, { passive: true, signal });
    track.addEventListener("pointerenter", onPointerEnter, { signal });
    track.addEventListener("pointerleave", onPointerLeave, { signal });
    track.addEventListener("touchstart", onTouchStart, { passive: true, signal });
    track.addEventListener("touchend", onTouchEnd, { signal });
    track.addEventListener("touchcancel", onTouchEnd, { signal });
    track.addEventListener("pointerdown", onPointerDown, { signal });
    window.addEventListener("pointermove", onPointerMove, { signal });
    window.addEventListener("pointerup", onPointerUp, { signal });
    window.addEventListener("pointercancel", onPointerUp, { signal });
    track.addEventListener("click", onClick, { capture: true, signal });
    track.addEventListener("dragstart", onDragStart, { signal });
    frame = requestAnimationFrame(tick);

    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <div
        ref={trackRef}
        className="scrollbar-hide relative flex gap-4 overflow-x-auto overscroll-x-contain select-none cursor-grab active:cursor-grabbing"
      >
        {COPIES.map((copy) =>
          PROJECTS.map((project) => (
            <div
              key={`${copy}-${project.href}`}
              style={{ width: `min(${project.width}px, 85vw)` }}
              className="flex-shrink-0"
              // Screen readers and the keyboard only meet each project once.
              aria-hidden={copy !== HOME_COPY || undefined}
            >
              <Card
                imageSrc={project.image.src}
                alt={project.image.alt}
                title={project.title}
                tagline={project.tagline}
                status={project.status}
                href={project.href}
                className="block w-full"
                isPriority={copy === HOME_COPY}
                tabIndex={copy === HOME_COPY ? undefined : -1}
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
}
