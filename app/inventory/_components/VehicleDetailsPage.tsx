
/* =========================
Vehicle Detail Page (VDP)
Server component that fetches a single vehicle
from Typesense by document ID
========================= */

import type { Metadata } from "next";

// Layout
import { Header, Footer } from "@/components/layout";

// Inventory components
import { ImageGallery } from "@/components/inventory";
import VDPWishlistButton from "@/components/inventory/VDPWishlistButton";
// Config, assets & services
import { getConstants } from "@/constants";
import { getVehicleById } from "@/lib/inventoryUrls";
import { stripHtml, parseImageUrls } from "@/utils/formatters";
import { getAppConfig, getSafeDealershipConfig } from "@/lib/appConfig";
import { generateMetadata as generateMetadataHelper } from "@/lib/metadataHelper";
import { headers } from "next/headers";
import AboutVehicle from "@/components/inventory/AboutVehicle";
import VehicleFeatures from "@/components/inventory/VehicleFeatures";
import {
    extractVehicleFeatureNames,
    getMatchedVehicleFeatures,
} from "@/components/inventory/vehicleFeaturesConfig";
import VDPRecentlyViewed from "@/components/inventory/VDPRecentlyViewed";
import { VehicleHeaderAndCTA } from "@/components/inventory/VehicleInfo";
import VehicleDetailsTabsNav from "@/components/inventory/VehicleDetailsTabsNav";
import ViewAllFeaturesButton from "@/components/inventory/ViewAllFeaturesButton";
import { VDPPriceDetails, VDPProtection } from "@/components/inventory/VDPPriceProtection";
import Link from "next/link";
import { getEffectivePrice } from "@/utils/pricing";
import RecentlyViewedTracker from "@/components/inventory/RecentlyViewedTracker";
import AskAnythingCard from "@/components/inventory/AskAnythingCard";
import StickyVehicleSidebar from "@/components/inventory/StickyVehicleSidebar";
// Force dynamic rendering — vehicle data changes frequently
export const dynamic = "force-dynamic";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
    try {
        const { slug } = await params;
        const vehicleParam = slug?.[0] || "";
        const firstDash = vehicleParam.indexOf("-");

        if (firstDash === -1) {
            throw new Error("Invalid vehicle param");
        }

        const appConfig = await getAppConfig();
        const id = vehicleParam.substring(0, firstDash);
        const vehicle = await getVehicleById(id, appConfig);

        if (!vehicle) {
            throw new Error("Vehicle not found");
        }

        const titleTemplate = appConfig.site.vdp_page_title_template;
        const descriptionTemplate = appConfig.site.vdp_page_description_template;

        return generateMetadataHelper({
            title: titleTemplate,
            description: descriptionTemplate,
            additionalReplacements: {
                year: String(vehicle.year),
                make: vehicle.make,
                model: vehicle.model,
                trim: vehicle.trim || "",
                dynamic_price_placeholder: String(vehicle.vehicle_type || "").trim().toLowerCase() === "as-is"
                    || (getEffectivePrice(vehicle.price, vehicle.special_price) ?? 0) <= 0
                    ? "Call for price"
                    : "$" + ((getEffectivePrice(vehicle.price, vehicle.special_price) ?? 0).toLocaleString()),
            },
        });
    } catch (error) {
        const appConfig = await getAppConfig();
        return generateMetadataHelper({
            title: appConfig.site.vdp_page_title_template,
            description: appConfig.site.vdp_page_description_template,
        });
    }
}
const showSidebar = true;

/* Page Component */
export default async function VehicleDetailsPage({
    vehicleParam,
}: {
    vehicleParam: string;
}) {
    const firstDash = vehicleParam.indexOf("-");
    if (firstDash === -1) return null;

    const appConfig = await getAppConfig();
    const safeD = getSafeDealershipConfig(appConfig.dealership);
    const { SITE_CONFIG, DEFAULT_PLACEHOLDER_IMAGE } = getConstants(appConfig);

    const id = vehicleParam.substring(0, firstDash);

    const vehicle = await getVehicleById(id, appConfig);
    if (!vehicle) return null;

    const description = vehicle?.vehicle_description?.replace(/_{10,}/g, "<hr />");

    const titleText = vehicle.title
        ? stripHtml(vehicle.title)
        : `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`;

    const images = vehicle.image_urls
        ? parseImageUrls(vehicle.image_urls, SITE_CONFIG.urls.assetBaseUrl)
        : [DEFAULT_PLACEHOLDER_IMAGE || `${SITE_CONFIG.urls.assetBaseUrl}/image/default-placeholder.jpg`];

    const isSold = vehicle.status?.toLowerCase() !== "instock";
    const isAsIs = String(vehicle.vehicle_type || "").trim().toLowerCase() === "as-is";
    const effectiveVdpPrice = getEffectivePrice(vehicle.price, vehicle.special_price) ?? 0;
    const vdpPrice = effectiveVdpPrice;
    const shouldCallForPrice = isAsIs || effectiveVdpPrice <= 0;

    const rawFeatures = extractVehicleFeatureNames(vehicle);
    const effectiveBodyType = vehicle?.body_type ?? vehicle?.body_style ?? null;
    const matchedFeatures = getMatchedVehicleFeatures(rawFeatures, effectiveBodyType);
    const hasFeatures = matchedFeatures.length > 0;

    let host = "www.grcars.ca";
    try {
        const headersList = await headers();
        const headerHost = headersList.get("host");
        if (headerHost) {
            host = headerHost;
        }
    } catch (e) { }

    const protocol = host.includes("localhost") || host.includes("127.0.0.1") ? "http" : "https";
    const baseUrl = `${protocol}://${host}`;
    const vehicleUrl = `${baseUrl}/inventory/${vehicleParam}`;

    const carSchema = {
        "@context": "https://schema.org",
        "@type": appConfig.schema_org?.vdp_entity_type || "Car",
        "name": titleText,
        "image": images,
        "description": vehicle.vehicle_description ? stripHtml(vehicle.vehicle_description) : titleText,
        "brand": {
            "@type": "Brand",
            "name": vehicle.make,
        },
        "model": vehicle.model,
        "vehicleModelDate": vehicle.year,
        "color": vehicle.exterior_color || undefined,
        "mileageFromOdometer": vehicle.odometer ? {
            "@type": "QuantitativeValue",
            "value": Number(vehicle.odometer),
            "unitCode": "KMT",
        } : undefined,
        "offers": {
            "@type": "Offer",
            ...(isAsIs || effectiveVdpPrice <= 0 ? {} : { "price": effectiveVdpPrice }),
            "priceCurrency": appConfig.schema_org?.currencies_accepted || "CAD",
            "availability": isSold ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
            "itemCondition": "https://schema.org/UsedCondition",
            "url": vehicleUrl,
            "seller": {
                "@type": appConfig.schema_org?.entity_type || "AutoDealer",
                "name": safeD.dealership_name,
                "telephone": safeD.sales_number_1 || safeD.toll_free_number_1 || "",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": safeD.full_address_1,
                    "addressLocality": safeD.city_1,
                    "addressRegion": safeD.province_1,
                    "postalCode": safeD.postal_code_1,
                    "addressCountry": safeD.country_1,
                },
            },
        },
    };
    return (
        <main className="min-h-screen bg-background flex flex-col items-center">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(carSchema) }}
            />
            <RecentlyViewedTracker vehicle={vehicle} inventoryId={id} />

            {/* Header spanning 100% viewport, inside contents are usually centered natively */}
            <div className="w-full bg-hero-bg">
                {/*  */}
            </div>

            <section className="w-full bg-background mt-0 lg:mt-5">
                <div className="w-full pt-[2px] flex-1 mx-auto">

                    {/* CONTAINER WRAPPER */}
                    <div className="mx-auto w-full max-w-[1320px] px-3 lg:px-8">

                        {/* SECTION ROW: Grid containing both columns */}
                        <div className="flex flex-col gap-8 lg:flex-row items-stretch relative w-full">

                            {/* Left column: Breadcrumbs + Gallery + Specs */}
                            <div className={`flex flex-col gap-8 items-start flex-1 min-w-0 w-full ${showSidebar ? "lg:flex-1" : "mx-auto"}`}>

                                {/* BREADCRUMBS */}
                                <nav className="flex items-center w-full h-12 lg:h-8 -mb-9 lg:-mb-6">
                                    <div className="flex items-center min-w-0 flex-1 pr-6 text-xs text-gray-500 gap-1 whitespace-nowrap overflow-hidden">
                                        <Link href="/inventory" className="hover:underline hover:text-black transition-colors shrink-0">
                                            All Cars
                                        </Link>
                                        <span className="shrink-0">/</span>
                                        <Link href={`/inventory/${vehicle.make}`} className="hover:underline hover:text-black transition-colors truncate min-w-0">
                                            {vehicle.make}
                                        </Link>
                                        <span className="shrink-0">/</span>
                                        <span className="text-gray-900 font-medium truncate min-w-0">
                                            {vehicle.model}
                                        </span>
                                    </div>

                                    <div id="vdp-top-wishlist-mobile" className="shrink-0 lg:hidden">
                                        <VDPWishlistButton vehicle={vehicle} />
                                    </div>
                                </nav>

                                {/* Image gallery */}
                                <ImageGallery images={images} title={titleText} isSold={isSold} id={id} vehicle={vehicle} />

                                {/* vehicle header on mobile */}
                                <div className={`flex justify-center w-full lg:hidden -mt-4`}>
                                    <div className="w-full space-y-5">
                                        <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                                            <VehicleHeaderAndCTA vehicle={vehicle} topWishlistId="vdp-top-wishlist-mobile" />
                                        </div>
                                        <AskAnythingCard vehicle={vehicle} vehicleUrl={vehicleUrl} />
                                    </div>
                                </div>

                                {/* Tab header */}
                                <div className="hidden lg:block sticky top-4 z-50 w-full mb-12 bg-white">
                                    <VehicleDetailsTabsNav
                                        isSold={isSold}
                                        hasFeatures={hasFeatures}
                                        hasDescription={Boolean(vehicle.vehicle_description)}
                                    />
                                </div>

                                {/* Specs grid & Extended Coverage */}
                                <div id="vehicle-details-section" className="w-full max-w-[925px] scroll-mt-44 mb-0 lg:mb-0">
                                    <AboutVehicle vehicle={vehicle} />
                                    <ViewAllFeaturesButton
                                        standardJson={vehicle.standard}
                                        techSpecsJson={vehicle.technical_specification}
                                        optionalJson={vehicle.optional}
                                    />
                                </div>

                                {/* Pricing Section */}
                                {!isSold && (
                                    <div className="w-full max-w-[925px] scroll-mt-44 mb-0 -mt-6 lg:-mt-6">
                                        <VDPPriceDetails
                                            price={vdpPrice}
                                            callForPrice={shouldCallForPrice}
                                        />
                                    </div>
                                )}

                                {/* Popular Vehicle Features Showcase (Features Section) */}
                                {hasFeatures && (
                                    <div
                                        id="vehicle-features-section"
                                        className="w-full max-w-[925px] scroll-mt-44 mb-0"
                                    >
                                        <VehicleFeatures vehicle={vehicle} />
                                    </div>
                                )}

                                <VDPProtection vehicle={vehicle} />

                                {/* Vehicle Description Section */}
                                {vehicle.vehicle_description && (
                                    <div
                                        id="vehicle-description-section"
                                        className="w-full max-w-[925px] bg-card border-none rounded-xl p-0 scroll-mt-44 mb-5 lg:mb-6"
                                    >
                                        <h2 className="text-[30px] text-center font-semibold text-black mb-[25px] lg:mt-7">
                                            Vehicle Description
                                        </h2>
                                        <div
                                            className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-foreground/80 leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: description }}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Right column: Sticky Sidebar + Right Aligned Wishlist */}
                            {showSidebar && (
                                <div className="hidden lg:block lg:w-[380px] xl:w-[400px] lg:flex-none">
                                    <div id="vdp-top-wishlist-desktop" className="flex justify-end w-full">
                                        <VDPWishlistButton vehicle={vehicle} />
                                    </div>

                                    <StickyVehicleSidebar>
                                        <div className="max-w-[400px] shadow-lg rounded-xl bg-white overflow-hidden">
                                            <VehicleHeaderAndCTA vehicle={vehicle} topWishlistId="vdp-top-wishlist-desktop" />
                                        </div>
                                        <div className="max-w-[400px]">
                                            <AskAnythingCard vehicle={vehicle} vehicleUrl={vehicleUrl} />
                                        </div>
                                    </StickyVehicleSidebar>
                                </div>
                            )}
                        </div>
                    </div>

                    
                </div>
            </section>
            {/* Recently Viewed Vehicles (excluding current open vehicle) */}
            <VDPRecentlyViewed currentVehicleId={id} />
        </main>
    );
}