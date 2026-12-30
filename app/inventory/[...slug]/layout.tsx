import type { Metadata } from "next";
import { headers } from "next/headers";
import { getAppConfig, getSafeDealershipConfig } from "@/lib/appConfig";
import { getVehicleBySlug, isVehicleDetailSlug } from "@/lib/inventoryUrls";
import { generateMetadata as generateMetadataHelper } from "@/lib/metadataHelper";
import { shouldEnableTracking } from "@/src/config/tracking";
import { MetaPixelViewContent } from "@/components/MetaPixelViewContent";
import { parseImageUrls } from "@/utils/formatters";
import { getEffectivePrice } from "@/utils/pricing";
import { isLocationSlug, extractLocationCityKey } from "@/lib/inventoryRouting";
import { getLocationPage } from "@/lib/locationPages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (isVehicleDetailSlug(slug)) {
    const appConfig = await getAppConfig();
    const dealership = getSafeDealershipConfig(appConfig.dealership);

    const vehicle = await getVehicleBySlug(slug, appConfig);

    if (!vehicle) {
      return {
        title: "Vehicle Not Found",
      };
    }

    const images = vehicle.image_urls
      ? parseImageUrls(vehicle.image_urls, appConfig.site.cdn_api)
      : [dealership.default_placeholder_image];

    return generateMetadataHelper({
      title: appConfig.site.vdp_page_title_template,
      description: appConfig.site.vdp_page_description_template,
      additionalReplacements: {
        year: String(vehicle.year),
        make: vehicle.make,
        model: vehicle.model,
        trim: vehicle.trim || "",
        dynamic_price_placeholder: String(vehicle.vehicle_type || "").trim().toLowerCase() === "as-is"
          || (getEffectivePrice(vehicle.price, vehicle.special_price) ?? 0) <= 0
          ? "Call for price"
          : "$" + (getEffectivePrice(vehicle.price, vehicle.special_price) ?? 0).toLocaleString("en-CA"),
      },
      canonicalPath: `/inventory/${slug[0]}`,
      images: images,
    });
  }

  const locationSegment = slug.find(isLocationSlug);
  const cityKey = locationSegment ? extractLocationCityKey(locationSegment) : null;
  const locationData = cityKey ? getLocationPage(cityKey) : null;

  if (locationData && cityKey) {
    const exactCanonicalUrl = `https://www.grcars.ca/inventory/used-car-${cityKey}/`;

    return generateMetadataHelper({
      title: locationData.title,
      description: locationData.description,
      canonicalUrl: exactCanonicalUrl,
      images: locationData.ogImage ? [locationData.ogImage] : undefined,
      siteName: "GR Cars",
      locale: "en_CA",
      robots: {
        index: true,
        follow: true,
      },
    });
  }

  return {};
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const isVDP = isVehicleDetailSlug(slug);

  let host = "www.grcars.ca";
  try {
    const headersList = await headers();
    const headerHost = headersList.get("host");
    if (headerHost) {
      host = headerHost;
    }
  } catch {
    // Fallback for static generation
  }

  const enableMetaPixel = isVDP && shouldEnableTracking(host);
  let vehicleId = "";

  if (enableMetaPixel) {
    const appConfig = await getAppConfig();
    const vehicle = await getVehicleBySlug(slug, appConfig);
    const stockNo = typeof vehicle?.stock_no === "string" ? vehicle.stock_no.trim() : "";
    vehicleId = stockNo || (vehicle?.id != null ? String(vehicle.id).trim() : "");
  }

  return (
    <>
      {enableMetaPixel && vehicleId && (
        <>
          <script
            id="meta-pixel-view-content"
            dangerouslySetInnerHTML={{
              __html: `if (typeof fbq === 'function' && window.__metaPixelLastViewContent !== ${JSON.stringify(vehicleId)}) { fbq('track', 'ViewContent', { content_ids: [${JSON.stringify(vehicleId)}], content_type: 'vehicle' }); window.__metaPixelLastViewContent = ${JSON.stringify(vehicleId)}; }`,
            }}
          />
          <MetaPixelViewContent vehicleId={vehicleId} />
        </>
      )}
      {children}
    </>
  );
}
