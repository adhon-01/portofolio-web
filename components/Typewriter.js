"use client";

import { useEffect, useState } from "react";

// Types text out character by character on mount. Used for the hero
// bio line so the page opens with motion instead of a static block —
// unless the visitor has "reduce motion" set at the OS level, in which
// case the full text is shown immediately instead.
export default function Typewriter({
  text,
  speed = 16,
  startDelay = 150,
  className = "",
  showCursor = true,
}) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setShown(text);
      setDone(true);
      return undefined;
    }

    let i = 0;
    let interval;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, startDelay, reducedMotion]);

  return (
    <span className={className}>
      {shown}
      {showCursor && <span className={`type-cursor ${done ? "blink" : ""}`}>▍</span>}
    </span>
  );
}
