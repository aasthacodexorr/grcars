import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ScriptLoader } from "@/components/ScriptLoader";
import { getAppConfig, getSafeDealershipConfig, getSafeSchemaOrgConfig } from "@/lib/appConfig";
import { generateMetadata as generateMetadataHelper } from "@/lib/metadataHelper";
import { CSS_VARIABLES } from "@/lib/colors";
import { headers } from "next/headers";
import { Inter } from "next/font/google";
import { Footer, Header } from "@/components/layout";
import { MainContent } from "@/components/layout/MainContent";
import { TrackingScripts } from "@/components/TrackingScripts";
import { MetaPixelRouteTracker } from "@/components/MetaPixelRouteTracker";
import { shouldEnableTracking, TRACKING_IDS } from "@/src/config/tracking";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export async function generateMetadata(): Promise<Metadata> {
  const appConfig = await getAppConfig();
  return {
    ...await generateMetadataHelper({
      title: appConfig.site.home_page_title,
      description: appConfig.site.home_page_description,
      canonicalPath: "",
    }),
    icons: {
      icon: [
        { url: "/fav.png", type: "image/png" },
      ],
      shortcut: "/fav.png",
      apple: "/fav.png",
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const appConfig = await getAppConfig();
  const safeD = getSafeDealershipConfig(appConfig.dealership);
  const safeSO = getSafeSchemaOrgConfig(appConfig.schema_org);

  let host = "www.grcars.ca";
  try {
    const headersList = await headers();
    const headerHost = headersList.get("host");
    if (headerHost) {
      host = headerHost;
    }
  } catch (e) {
    // Fallback for static generation
  }

  const protocol = host.includes("localhost") || host.includes("127.0.0.1") ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;
  const enableMetaPixel = shouldEnableTracking(host);
  const metaPixelId = TRACKING_IDS.metaPixelId;

  const schemaOrgData = {
    "@context": "https://schema.org",
    "@type": safeSO.entity_type || "AutoDealer",
    "name": safeD.dealership_name,
    "image": safeD.dealership_logo || safeD.default_placeholder_image,
    "telephone": safeD.sales_number_1 || safeD.toll_free_number_1 || "",
    "email": safeD.email_1 || "",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": safeD.full_address_1,
      "addressLocality": safeD.city_1,
      "addressRegion": safeD.province_1,
      "postalCode": safeD.postal_code_1,
      "addressCountry": safeD.country_1,
    },
    "url": baseUrl,
    "priceRange": safeSO.price_range || "$$",
    "openingHours": safeSO.opening_hours || "Mo-Su 09:00-18:00",
  };

  return (
    <html
      lang="en"
      className={`h-full antialiased ${inter.variable}`}
      style={CSS_VARIABLES as React.CSSProperties}
    >
      <head>
        <meta name="google-site-verification" content="baLfw6UhZYtwQ96qlFYXGvClucivwFq74oEzGumLibs" />
        <meta name="google-site-verification" content="pE0p6Y8w-FeZvrq9CLx7dvLjvZVpsPP2fZj-rhyKE88" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        {/* Load form validation script before any interactive content */}
        <ScriptLoader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgData) }}
        />
        {/* Synchronously check returning visitor before paint to prevent flash of initial text */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var v=localStorage.getItem("grcars_recently_viewed");if(v){var p=JSON.parse(v);if(Array.isArray(p)&&p.length>0){document.documentElement.classList.add("is-returning-visitor");}}}catch(e){}})();`,
          }}
        />
        {/* Synchronously hide global header/footer before paint on standalone finance ad & thank-you pages */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=window.location.pathname||"";if(p.length>1&&p.endsWith("/"))p=p.slice(0,-1);var ads=["/finance-brampton","/finance-london","/finance-kitchener","/finance-hamilton","/finance-barrie","/finance-kingston"];var tys=["/thank-you-finance","/thank-you"];var k="grcars_from_finance_ad";if(ads.indexOf(p)!==-1){sessionStorage.setItem(k,"1");document.documentElement.classList.add("hide-site-chrome");}else if(tys.indexOf(p)!==-1&&sessionStorage.getItem(k)==="1"){document.documentElement.classList.add("hide-site-chrome");}}catch(e){}})();`,
          }}
        />
        {enableMetaPixel && (
          <script
            id="meta-pixel-base"
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`,
            }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        {enableMetaPixel && (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}
        <Providers config={appConfig}>
          <Header />
          <MainContent>{children}</MainContent>
          <Footer />
        </Providers>
        <TrackingScripts />
        <MetaPixelRouteTracker />
      </body>
    </html>
  );
}