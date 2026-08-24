"use client";

import Link from "next/link";
import { useState } from "react";
import SessionClock from "./SessionClock";

const NAV_ITEMS = [
  { href: "/#chapters", label: "Work" },
  { href: "/#ask", label: "Ask" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container-wide">
        <nav>
          <div className="site-name-group">
            <Link href="/" className="site-name" onClick={() => setOpen(false)}>
              Muhammad Romadhon
            </Link>
            <SessionClock />
          </div>

          <div className="nav-right">
            <div className="nav-links">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="nav-toggle-bar" />
              <span className="nav-toggle-bar" />
              <span className="nav-toggle-bar" />
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </nav>

        <div id="mobile-nav" className={`nav-mobile ${open ? "is-open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
