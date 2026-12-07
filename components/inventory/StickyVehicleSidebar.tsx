"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function StickyVehicleSidebar({
  children,
}: {
  children: ReactNode;
}) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(24);

  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    const updateStickyTop = () => {
      const sidebarHeight = sidebar.getBoundingClientRect().height;
      setStickyTop(Math.min(24, window.innerHeight - sidebarHeight - 24));
    };

    const resizeObserver = new ResizeObserver(updateStickyTop);
    resizeObserver.observe(sidebar);
    window.addEventListener("resize", updateStickyTop);
    updateStickyTop();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateStickyTop);
    };
  }, []);

  return (
    <div
      ref={sidebarRef}
      className="sticky h-fit space-y-4 lg:-mt-2"
      style={{ top: `${stickyTop}px` }}
    >
      {children}
    </div>
  );
}
