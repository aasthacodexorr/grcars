"use client";

import { usePathname } from "next/navigation";
import { isVehicleDetailSlug } from "@/lib/inventoryUrls";
import { useHideSiteChrome } from "@/lib/standaloneRoutes";

export function MainContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideChrome = useHideSiteChrome();
  const inventorySegments = pathname?.startsWith("/inventory/")
    ? pathname.slice("/inventory/".length).split("/").filter(Boolean)
    : [];
  const isVehicleDetail = isVehicleDetailSlug(inventorySegments);
  const topMargin =
    pathname === "/certified" || isVehicleDetail || hideChrome ? "" : "mt-10";

  return (
    <div className={`site-chrome-main flex-1 flex flex-col min-h-screen ${topMargin} lg:mt-0`}>
      {children}
    </div>
  );
}
