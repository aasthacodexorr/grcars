"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Heart, Repeat, Search, Wallet } from "lucide-react";
import suvImg from "@/assets/cars/suv.webp";
import sedanImg from "@/assets/cars/sedan.webp";
import truckImg from "@/assets/cars/truck.webp";
import evsImg from "@/assets/cars/electric.webp";
import hybridImg from "@/assets/cars/hybrid.webp";
import coupeImg from "@/assets/cars/coupe.webp";
import hatchbackImg from "@/assets/cars/hatchback.webp";
import { useAppConfig } from "@/app/providers";
import { getConstants } from "@/constants";
import { useWishlist } from "@/context/WishlistContext";
import {
  BODY_TYPE_GROUPS,
  findBodyTypeGroup,
  useRecentSearches,
} from "@/lib/recentSearches";
import {
  getFeaturedVehicles,
  type FeaturedVehicle,
} from "@/lib/featuredVehicles";
import {
  getVehicleInventoryId,
  isSoldVehicle,
  RecentlyViewedVehicle,
  useRecentlyViewed,
} from "@/lib/recentlyViewed";
import { getEffectivePrice, isValidPriceDrop } from "@/utils/pricing";
import { getInventoryUrlByRefinement } from "@/lib/inventoryUrls";

function buildVdpUrl(vehicle: RecentlyViewedVehicle): string {
  const id = getVehicleInventoryId(vehicle);
  const slug = [id, vehicle.year, vehicle.make, vehicle.model, vehicle.trim]
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `/inventory/${slug}`;
}

function resolveVehicleImage(
  vehicle: RecentlyViewedVehicle,
  assetBaseUrl?: string,
  placeholder?: string
): string {
  const raw = vehicle.image_urls ?? vehicle.image ?? vehicle.image_url;
  const list =
    typeof raw === "string"
      ? raw.split(";")
      : Array.isArray(raw)
      ? raw
      : [];
  if (list.length > 0 && list[0]) {
    const first = String(list[0]).trim();
    if (first.startsWith("/")) {
      return `${assetBaseUrl || ""}${first}`;
    }
    return first;
  }
  return placeholder || `${assetBaseUrl || ""}/image/default-placeholder.jpg`;
}

function formatCurrency(amount: number): string {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

const BODY_TYPE_IMAGE_MAP: Record<string, string | undefined> = {
  "body-suvs": suvImg?.src,
  suvs: suvImg?.src,
  suv: suvImg?.src,
  "body-sedans": sedanImg?.src,
  sedans: sedanImg?.src,
  sedan: sedanImg?.src,
  "body-trucks": truckImg?.src,
  trucks: truckImg?.src,
  truck: truckImg?.src,
  pickup: truckImg?.src,
  evs: evsImg?.src,
  ev: evsImg?.src,
  electric: evsImg?.src,
  hybrids: hybridImg?.src,
  hybrid: hybridImg?.src,
  "body-coupes": coupeImg?.src,
  coupes: coupeImg?.src,
  coupe: coupeImg?.src,
  "body-hatchbacks": hatchbackImg?.src,
  hatchbacks: hatchbackImg?.src,
  hatchback: hatchbackImg?.src,
  "body-minivans": suvImg?.src,
  minivans: suvImg?.src,
  minivan: suvImg?.src,
  van: suvImg?.src,
  "body-convertibles": coupeImg?.src,
  convertibles: coupeImg?.src,
  convertible: coupeImg?.src,
};

function resolveBodyTypeImage(
  label: string,
  groupId?: string
): string | undefined {
  if (groupId && BODY_TYPE_IMAGE_MAP[groupId]) {
    return BODY_TYPE_IMAGE_MAP[groupId];
  }
  const normalized = label.trim().toLowerCase();
  return BODY_TYPE_IMAGE_MAP[normalized];
}

interface SearchCardItem {
  id: string;
  label: string;
  subtitle?: string;
  url: string;
  query?: string;
  image?: string;
}

function VehicleCardRow({
  vehicle,
  index,
  keyPrefix,
  assetBaseUrl,
  placeholderImage,
  isInWishlist,
  addToWishlist,
  removeFromWishlist,
}: {
  vehicle: RecentlyViewedVehicle;
  index: number;
  keyPrefix: string;
  assetBaseUrl?: string;
  placeholderImage?: string;
  isInWishlist: (id: string) => boolean;
  addToWishlist: (item: {
    inventory_id: string;
    title: string;
    price: number;
    odometer: number;
    image_url: string;
    year: number;
    make: string;
    model: string;
    trim: string;
    stock_no: string;
    drivetrain: string;
    status: string;
  }) => void;
  removeFromWishlist: (id: string) => void;
}) {
  const id = getVehicleInventoryId(vehicle) || `${keyPrefix}-${index}`;
  const vdpUrl = buildVdpUrl(vehicle);
  const title =
    [vehicle.year, vehicle.make, vehicle.model].filter(Boolean).join(" ") ||
    "Featured Vehicle";
  const trim = vehicle.trim ? String(vehicle.trim) : "";
  const imageSrc = resolveVehicleImage(vehicle, assetBaseUrl, placeholderImage);

  const rawPrice = Number(vehicle.price) || 0;
  const rawSpecial = Number(vehicle.special_price) || 0;
  const effectivePrice = getEffectivePrice(rawPrice, rawSpecial) ?? 0;
  const isAsIs = String(vehicle.vehicle_type || "").trim().toLowerCase() === "as-is";
  const shouldCallForPrice = isAsIs || effectivePrice <= 0;
  const hasPriceDrop = !shouldCallForPrice && isValidPriceDrop(rawPrice, rawSpecial);
  const saved = id ? isInWishlist(id) : false;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!id) return;
    if (saved) {
      removeFromWishlist(id);
    } else {
      addToWishlist({
        inventory_id: id,
        title,
        price: effectivePrice,
        odometer: Number(vehicle.odometer) || 0,
        image_url: imageSrc,
        year: Number(vehicle.year) || 0,
        make: String(vehicle.make || ""),
        model: String(vehicle.model || ""),
        trim,
        stock_no: String(vehicle.stock_no || ""),
        drivetrain: String(vehicle.drivetrain || ""),
        status: String(vehicle.status || "instock"),
      });
    }
  };

  return (
    <Link
      href={vdpUrl}
      className="group flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1 transition-colors"
    >
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-bold text-[#0F2942] group-hover:text-brand-green transition-colors truncate">
          {title}
        </p>
        {trim && (
          <p className="text-[12px] text-gray-500 truncate mt-0.5">{trim}</p>
        )}
        <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
          {hasPriceDrop && (
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-2.5 w-2.5"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </span>
          )}
          {shouldCallForPrice ? (
            <span className="inline-flex items-center gap-1 text-[14px] font-extrabold text-price-green">
              <svg className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>Call for price</span>
            </span>
          ) : (
            <span className="text-[14px] font-extrabold text-[#0F2942]">
              {formatCurrency(effectivePrice)}
            </span>
          )}
        </div>
        {hasPriceDrop && rawPrice > 0 && (
          <p className="text-[11px] text-gray-500 mt-0.5">
            was{" "}
            <span className="line-through">{formatCurrency(rawPrice)}</span>
          </p>
        )}
      </div>

      <div className="relative w-[108px] h-[72px] rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="108px"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={saved ? "Remove from saved" : "Save vehicle"}
          className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#0F2942] shadow-xs hover:scale-110 transition-transform cursor-pointer"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              saved ? "fill-brand text-brand" : "text-[#0F2942]"
            }`}
          />
        </button>
      </div>
    </Link>
  );
}

function VehicleListSkeleton() {
  return (
    <div className="flex flex-col divide-y divide-gray-100 flex-1 animate-pulse">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
        >
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-4 w-3/4 rounded bg-gray-200" />
            <div className="h-3 w-1/3 rounded bg-gray-100" />
            <div className="h-4 w-20 rounded bg-gray-200 mt-1" />
          </div>
          <div className="w-[108px] h-[72px] rounded-lg bg-gray-200 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export default function WelcomeBackCards() {
  const appConfig = useAppConfig();
  const { SITE_CONFIG, DEFAULT_PLACEHOLDER_IMAGE } = getConstants(appConfig);
  const {
    recentlyViewed,
    isResolved: isRecentResolved,
  } = useRecentlyViewed(appConfig);
  const { recentSearches } = useRecentSearches();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [featuredVehicles, setFeaturedVehicles] = useState<
    RecentlyViewedVehicle[]
  >([]);
  const [loadedFeaturedKey, setLoadedFeaturedKey] = useState<string | null>(
    null
  );
  const [liveCounts, setLiveCounts] = useState<Record<string, number>>({});
  const [bodyTypeCounts, setBodyTypeCounts] = useState<Record<string, number>>(
    {}
  );
  const [loadedBodyTypesKey, setLoadedBodyTypesKey] = useState<string | null>(
    null
  );

  const typesenseHost = appConfig?.site?.typesense_host;
  const typesenseCollection = appConfig?.site?.collection;
  const featuredApiKey = appConfig?.site?.feature_inventory_key;
  const searchApiKey = appConfig?.site?.inventory_search_only_key;

  const hasFeaturedConfig = Boolean(
    typesenseHost && typesenseCollection && featuredApiKey
  );
  const isLoadingFeatured =
    hasFeaturedConfig && loadedFeaturedKey !== featuredApiKey;

  const shouldFallbackToRecentSearches =
    !isLoadingFeatured && featuredVehicles.length === 0;

  const hasSearchConfig = Boolean(
    typesenseHost && typesenseCollection && searchApiKey
  );
  const bodyTypesKey = `${typesenseHost || ""}:${typesenseCollection || ""}:${searchApiKey || ""}`;
  const isLoadingBodyTypes =
    shouldFallbackToRecentSearches &&
    hasSearchConfig &&
    loadedBodyTypesKey !== bodyTypesKey;

  const activeVehicles = useMemo(
    () => recentlyViewed.filter((v) => !isSoldVehicle(v)).slice(0, 3),
    [recentlyViewed]
  );

  // Fetch featured vehicles using the shared lib/featuredVehicles helper (same pattern as Cardora)
  useEffect(() => {
    if (!hasFeaturedConfig || !featuredApiKey) {
      return;
    }

    let cancelled = false;
    getFeaturedVehicles(appConfig, 3)
      .then((data: FeaturedVehicle[]) => {
        if (cancelled) return;
        const normalized: RecentlyViewedVehicle[] = data
          .filter((vehicle) => !isSoldVehicle(vehicle as RecentlyViewedVehicle))
          .slice(0, 3)
          .map((vehicle) => {
            const staticImg =
              vehicle.static_images?.find((img) => img.active === "1")
                ?.image_url ||
              vehicle.static_images?.[0]?.image_url ||
              "";
            const resolvedImages = vehicle.image_urls || staticImg || undefined;

            return {
              ...vehicle,
              inventory_id: vehicle.inventory_id ?? vehicle.id,
              price: vehicle.price ?? vehicle.selling_price ?? 0,
              image_urls: resolvedImages,
            };
          });
        setFeaturedVehicles(normalized);
      })
      .finally(() => {
        if (!cancelled) setLoadedFeaturedKey(featuredApiKey);
      });

    return () => {
      cancelled = true;
    };
  }, [appConfig, hasFeaturedConfig, featuredApiKey]);

  // Fallback: fetch live body_type facet counts when no featured vehicles are available
  useEffect(() => {
    if (!shouldFallbackToRecentSearches || !typesenseHost || !typesenseCollection || !searchApiKey) {
      return;
    }

    let cancelled = false;
    fetch(
      `https://${typesenseHost}/collections/${typesenseCollection}/documents/search?q=*&filter_by=status:=instock&facet_by=body_type&max_facet_values=50&per_page=0`,
      { headers: { "X-TYPESENSE-API-KEY": searchApiKey } }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.facet_counts) return;
        const bodyFacet = data.facet_counts.find(
          (f: { field_name?: string }) => f.field_name === "body_type"
        );
        if (!Array.isArray(bodyFacet?.counts)) return;

        const grouped: Record<string, number> = {};
        for (const entry of bodyFacet.counts as {
          value?: string;
          count?: number;
        }[]) {
          const val = String(entry.value || "").trim().toLowerCase();
          const count = Number(entry.count) || 0;
          if (!val || count <= 0) continue;

          const matchedGroup = BODY_TYPE_GROUPS.find((g) =>
            g.matchValues.includes(val)
          );
          if (matchedGroup) {
            grouped[matchedGroup.id] = (grouped[matchedGroup.id] || 0) + count;
          }
        }
        setBodyTypeCounts(grouped);
      })
      .catch(() => {
        // Ignore facet lookup errors
      })
      .finally(() => {
        if (!cancelled) setLoadedBodyTypesKey(bodyTypesKey);
      });

    return () => {
      cancelled = true;
    };
  }, [
    shouldFallbackToRecentSearches,
    typesenseHost,
    typesenseCollection,
    searchApiKey,
    bodyTypesKey,
  ]);

  // Build middle-card fallback items: real recent searches first, or body types with live vehicle counts
  const { isShowingRecent, searchItems } = useMemo<{
    isShowingRecent: boolean;
    searchItems: SearchCardItem[];
  }>(() => {
    if (recentSearches.length > 0) {
      return {
        isShowingRecent: true,
        searchItems: recentSearches.slice(0, 4).map((s) => {
          const matchedGroup = BODY_TYPE_GROUPS.find(
            (g) => g.label.toLowerCase() === s.label.trim().toLowerCase()
          );
          const groupCount = matchedGroup
            ? bodyTypeCounts[matchedGroup.id]
            : undefined;
          const resolvedCount =
            typeof groupCount === "number" ? groupCount : s.count;

          return {
            id: s.id,
            label: s.label,
            subtitle:
              typeof resolvedCount === "number"
                ? `${resolvedCount.toLocaleString("en-US")} ${
                    resolvedCount === 1 ? "result" : "results"
                  }`
                : undefined,
            url: s.url,
            query: s.query,
            image: resolveBodyTypeImage(s.label, matchedGroup?.id),
          };
        }),
      };
    }

    const latestBodyGroup = findBodyTypeGroup(activeVehicles[0]?.body_type);
    const withCounts = BODY_TYPE_GROUPS.map((group) => ({
      group,
      count: bodyTypeCounts[group.id] || 0,
    }));

    const available = withCounts
      .filter((item) => item.count > 0)
      .sort((a, b) => {
        if (latestBodyGroup) {
          if (a.group.id === latestBodyGroup.id) return -1;
          if (b.group.id === latestBodyGroup.id) return 1;
        }
        return b.count - a.count;
      });

    const listToShow =
      available.length > 0 ? available.slice(0, 4) : withCounts.slice(0, 4);

    return {
      isShowingRecent: false,
      searchItems: listToShow.map(({ group, count }) => ({
        id: group.id,
        label: group.label,
        subtitle:
          count > 0
            ? `${count.toLocaleString("en-US")} ${
                count === 1 ? "result" : "results"
              }`
            : "Browse vehicles",
        url: getInventoryUrlByRefinement("body_type", group.urlValues, appConfig),
        image: resolveBodyTypeImage(group.label, group.id),
      })),
    };
  }, [recentSearches, bodyTypeCounts, activeVehicles, appConfig]);

  // Fetch live result counts from Typesense for fallback recent-search items that have a query string
  useEffect(() => {
    if (!shouldFallbackToRecentSearches || !typesenseHost || !typesenseCollection || !searchApiKey) {
      return;
    }

    const itemsToFetch = searchItems.filter(
      (item) => item.query && liveCounts[item.id] === undefined
    );
    if (itemsToFetch.length === 0) return;

    let cancelled = false;
    Promise.all(
      itemsToFetch.map(async (item) => {
        try {
          const res = await fetch(
            `https://${typesenseHost}/collections/${typesenseCollection}/documents/search?q=${encodeURIComponent(
              item.query!
            )}&query_by=make,model,trim,body_type,year&filter_by=status:=instock&per_page=0`,
            { headers: { "X-TYPESENSE-API-KEY": searchApiKey } }
          );
          if (!res.ok) return null;
          const data = await res.json();
          if (typeof data.found === "number") {
            return { id: item.id, count: data.found };
          }
        } catch {
          return null;
        }
        return null;
      })
    ).then((results) => {
      if (cancelled) return;
      const updates: Record<string, number> = {};
      for (const r of results) {
        if (r) updates[r.id] = r.count;
      }
      if (Object.keys(updates).length > 0) {
        setLiveCounts((prev) => ({ ...prev, ...updates }));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [
    shouldFallbackToRecentSearches,
    searchItems,
    typesenseHost,
    typesenseCollection,
    searchApiKey,
    liveCounts,
  ]);

  if (isRecentResolved && activeVehicles.length === 0) {
    return null;
  }

  if (!isRecentResolved) {
    return (
      <div
        aria-hidden="true"
        className="hero-welcome-returning relative z-20 -mt-28 md:-mt-36 px-4 sm:px-6 md:px-12 pb-6"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Skeleton Card 1: Recently viewed */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 flex flex-col">
            <h2 className="text-[18px] md:text-[20px] font-bold text-[#0F2942] mb-3">
              Recently viewed
            </h2>
            <VehicleListSkeleton />
          </div>

          {/* Skeleton Card 2: Manager special / Recent searches */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 flex flex-col">
            <div className="h-6 md:h-7 w-40 rounded bg-gray-200 mb-3 animate-pulse" />
            <VehicleListSkeleton />
          </div>

          {/* Skeleton Card 3: Stacked Financing & Sell/Trade CTA Cards */}
          <div className="flex flex-col gap-4 h-full animate-pulse">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="bg-[#a8d4fc] rounded-[18px] p-[18px] flex flex-col justify-between flex-1"
              >
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-white/20 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-40 rounded bg-white/25" />
                    <div className="h-3 w-full rounded bg-white/15" />
                  </div>
                </div>
                <div className="mt-5 h-10 w-full rounded-full bg-white/80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-welcome-returning relative z-20 -mt-28 md:-mt-36 px-8 sm:px-6 md:px-12 pb-6">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* Card 1: Recently viewed */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[18px] md:text-[20px] font-bold text-[#0F2942]">
              Recently viewed
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-gray-100 flex-1">
            {activeVehicles.map((vehicle, index) => (
              <VehicleCardRow
                key={getVehicleInventoryId(vehicle) || `recent-${index}`}
                vehicle={vehicle}
                index={index}
                keyPrefix="recent"
                assetBaseUrl={SITE_CONFIG?.urls?.assetBaseUrl}
                placeholderImage={DEFAULT_PLACEHOLDER_IMAGE}
                isInWishlist={isInWishlist}
                addToWishlist={addToWishlist}
                removeFromWishlist={removeFromWishlist}
              />
            ))}
          </div>
        </div>

        {/* Card 2: Manager special (falls back to Recent searches if no featured vehicles) */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            {isLoadingFeatured ? (
              <div className="h-6 md:h-7 w-40 rounded bg-gray-200 animate-pulse" />
            ) : (
              <h2 className="text-[18px] md:text-[20px] font-bold text-[#0F2942]">
                {shouldFallbackToRecentSearches
                  ? "Recent searches"
                  : "Manager special"}
              </h2>
            )}
          </div>

          {isLoadingFeatured ? (
            <VehicleListSkeleton />
          ) : featuredVehicles.length > 0 ? (
            <div className="flex flex-col divide-y divide-gray-100 flex-1">
              {featuredVehicles.map((vehicle, index) => (
                <VehicleCardRow
                  key={getVehicleInventoryId(vehicle) || `featured-${index}`}
                  vehicle={vehicle}
                  index={index}
                  keyPrefix="featured"
                  assetBaseUrl={SITE_CONFIG?.urls?.assetBaseUrl}
                  placeholderImage={DEFAULT_PLACEHOLDER_IMAGE}
                  isInWishlist={isInWishlist}
                  addToWishlist={addToWishlist}
                  removeFromWishlist={removeFromWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-gray-100 flex-1">
              {!isShowingRecent && isLoadingBodyTypes
                ? [0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1 animate-pulse"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="h-10 w-16 rounded-lg bg-gray-200 shrink-0" />
                        <div className="space-y-2 flex-1">
                          <div className="h-4 w-28 rounded bg-gray-200" />
                          <div className="h-3 w-20 rounded bg-gray-100" />
                        </div>
                      </div>
                      <div className="h-4 w-4 rounded bg-gray-200 shrink-0" />
                    </div>
                  ))
                : searchItems.map((item) => {
                    const liveCount = liveCounts[item.id];
                    const subtitle =
                      typeof liveCount === "number"
                        ? `${liveCount.toLocaleString("en-US")} ${
                            liveCount === 1 ? "result" : "results"
                          }`
                        : item.subtitle || "Explore matching vehicles";

                    return (
                      <Link
                        key={item.id}
                        href={item.url}
                        className="group flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          {item.image ? (
                            <div className="relative h-10 w-16 shrink-0 flex items-center justify-center border border-gray-200 rounded-lg bg-[#F5F7FA] text-[#0F2942]/60 overflow-hidden">
                              <Image
                                src={item.image}
                                alt={item.label}
                                width={64}
                                height={40}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          ) : (
                            <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#0F2942]/60">
                              <Search className="h-4 w-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-[15px] font-bold text-[#0F2942] group-hover:text-brand-green transition-colors truncate">
                              {item.label}
                            </p>
                            <p className="text-[13px] text-gray-500 mt-0.5 truncate">
                              {subtitle}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 shrink-0 text-[#0F2942]/70 group-hover:text-brand-green group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    );
                  })}
            </div>
          )}
        </div>

        {/* Card 3: Stacked Financing & Sell/Trade CTA Cards */}
        <div className="flex flex-col gap-4 h-full">
          <div className="bg-[#a8d4fc] text-[#003366] rounded-[18px] p-[18px] flex flex-col justify-between flex-1">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0062bd]">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-[21px] font-extrabold leading-[1.2] tracking-[-0.02em]">
                  Financing made simple
                </h3>
                <p className="mt-1.5 text-[12.5px] text-[#5a6b7c] leading-[1.4]">
                  No credit impact, view real payments while shopping.
                </p>
              </div>
            </div>
            <Link
              href="/finance"
              className="mt-5 w-full rounded-full bg-[#0062bd] hover:bg-[#0052a0] text-white text-[14px] font-bold leading-none py-3 px-3.5 text-center transition-colors"
            >
              Get Pre-Qualified
            </Link>
          </div>

          <div className="bg-[#c5d4e0] text-[#003366] rounded-[18px] p-[18px] flex flex-col justify-between flex-1">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0062bd]">
                <Repeat className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-[21px] font-extrabold leading-[1.2] tracking-[-0.02em]">
                  Sell or trade your car
                </h3>
                <p className="mt-1.5 text-[12.5px] text-[#5a6b7c] leading-[1.4]">
                  Get a real offer in under 2 minutes. Sell or trade your vehicle.
                </p>
              </div>
            </div>
            <Link
              href="/trade-in-my-car"
              className="mt-5 w-full rounded-full bg-[#0062bd] hover:bg-[#0052a0] text-white text-[14px] font-bold leading-none py-3 px-3.5 text-center transition-colors"
            >
              Get Your Offer
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
