"use client";

import { useEffect, useRef } from "react";
import { useAppConfig } from "@/app/providers";
import { useRecentlyViewed, getVehicleInventoryId, isSoldVehicle } from "@/lib/recentlyViewed";
import { addRecentSearch, findBodyTypeGroup } from "@/lib/recentSearches";
import { getInventoryUrlByRefinement } from "@/lib/inventoryUrls";

interface RecentlyViewedTrackerProps {
  vehicle?: Record<string, any> | null;
  inventoryId?: string | number;
}

export default function RecentlyViewedTracker({
  vehicle,
  inventoryId,
}: RecentlyViewedTrackerProps) {
  const appConfig = useAppConfig();
  const { addRecentlyViewed } = useRecentlyViewed();
  const lastTrackedKey = useRef<string | null>(null);

  useEffect(() => {
    const target = vehicle ?? (inventoryId ? { id: inventoryId } : null);
    if (!target) return;

    // Do not track sold inventory in recently viewed
    if (isSoldVehicle(target)) {
      return;
    }

    const currentId = getVehicleInventoryId(vehicle) || (inventoryId ? String(inventoryId).trim() : "");
    if (!currentId || lastTrackedKey.current === currentId) {
      return;
    }

    lastTrackedKey.current = currentId;
    if (vehicle) {
      addRecentlyViewed(vehicle);
      const bodyGroup = findBodyTypeGroup(vehicle.body_type);
      if (bodyGroup) {
        addRecentSearch({
          label: bodyGroup.label,
          url: getInventoryUrlByRefinement("body_type", bodyGroup.urlValues, appConfig),
        });
      }
    }
  }, [addRecentlyViewed, vehicle, inventoryId, appConfig]);

  return null;
}
