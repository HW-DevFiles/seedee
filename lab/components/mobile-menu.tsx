"use client";

import { useRef, type ReactNode } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details
      ref={menu}
      className="mobile-menu"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          close();
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Navigation menu">
        <span />
        <span />
      </summary>
      <nav
        aria-label="Mobile"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a"))
            close();
        }}
      >
        {children}
      </nav>
    </details>
  );
}
