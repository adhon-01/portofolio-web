"use client";

import { useEffect, useState } from "react";

function format(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

// A small live-ticking "session uptime" readout — decorative, but it's
// real client-side state, not a static string, which is the point: the
// site should feel like a running system, not a poster.
export default function SessionClock() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      setElapsed((Date.now() - start) / 1000);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="session-clock">
      <span className="session-clock-dot" />
      session {format(elapsed)}
    </span>
  );
}
