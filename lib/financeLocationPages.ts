import type { Metadata } from "next";
import { getAppConfig, getSafeDealershipConfig } from "@/lib/appConfig";

export type FinanceLocationKey =
  | "brampton"
  | "london"
  | "kitchener"
  | "hamilton"
  | "barrie"
  | "kingston";

export interface FinanceFAQItem {
  q: string;
  a: string;
}

export interface FinanceLocationPageConfig {
  cityKey: FinanceLocationKey;
  city: string;
  cityDisplay: string;
  slug: string;
  heading: string;
  welcomeHeading: string;
  welcomeBody: string;
  faqHeading: string;
  faqs: FinanceFAQItem[];
  meta: {
    url: string;
    canonical: string;
    title: string;
    description: string;
    ogTitle: string;
  };
}

function buildCityFaqs(city: string, cityDisplay: string, isBrampton: boolean): FinanceFAQItem[] {
  return [
    {
      q: `How can I apply for used car financing in ${cityDisplay} with GR Cars?`,
      a: isBrampton
        ? "You can apply directly through our online finance form or visit our indoor showroom in Brampton. Once you share a few basic details, our team reviews your information and connects you with the right lender. We handle all communication with the banks and lenders on your behalf, so getting approved is simple and quick."
        : `You can apply directly through our online finance form right here from ${cityDisplay}. Once you share a few basic details, our team reviews your information and connects you with the right lender. We handle all communication with the banks and lenders on your behalf, so getting approved is simple and quick.`,
    },
    {
      q: "Can I get approved for financing if I have bad credit or no credit?",
      a: "Yes. We specialize in helping customers across all credit backgrounds. Whether your credit is perfect, rebuilding, or you’re a first-time buyer with no credit history, our finance experts work with multiple lenders to secure a solution that fits your situation. Approval rates are high, and most applicants receive a quick response.",
    },
    {
      q: "What documents do I need for a car finance application?",
      a: "To start your financing process, you’ll typically need a valid driver’s license, proof of income, and proof of address. Our finance department may request additional documents depending on the lender’s requirements, but we’ll guide you through each step to make the process easy.",
    },
    {
      q: "How long does it take to get financing approval?",
      a: "In most cases, approvals are completed the same day. Since we work with a large network of lenders, we can match your application quickly and help you finalize your purchase without unnecessary waiting.",
    },
    {
      q: "Do you offer car loans only for used vehicles?",
      a: "Our main focus is used vehicles, but we also have new models available, including options from Honda, Hyundai, and Volkswagen. You can finance both used and new vehicles through the same application process.",
    },
    {
      q: "Is there a minimum credit score required to apply for financing?",
      a: "No specific credit score is required. Our goal is to help every customer find a suitable plan. Because we partner with many leading lenders, we can often arrange approvals even for those with low or limited credit scores.",
    },
    {
      q: "Can I trade in my old vehicle when applying for financing?",
      a: "Yes. We accept trade-ins to help you lower the cost of your next car. Our appraisal team provides a fair market value for your vehicle, and you can apply the amount toward your new purchase or financing plan.",
    },
    {
      q: "What types of vehicles can I finance through GR Cars?",
      a: "You can finance all types of vehicles in our inventory, including sedans, SUVs, trucks, vans, hatchbacks, and coupes. With over 300 vehicles to choose from, we’ll help you find the one that suits your lifestyle and budget.",
    },
    {
      q: `Do you provide used car financing outside ${city}?`,
      a: "Yes. We serve customers across Ontario, including Brampton, Mississauga, Toronto, Etobicoke, Milton, Caledon, Oakville, Bolton, Guelph, Kitchener, Burlington, Waterloo, London, Hamilton, Barrie, and Kingston. You can start your application online, and our finance team will assist you remotely.",
    },
    {
      q: `Why should I choose GR Cars for used car financing in ${cityDisplay}?`,
      a: "We are an OMVIC-licensed and UCDA-member dealership, committed to honest service and customer satisfaction. With access to top lenders, personalized financing options, and a large indoor showroom, we make it easy to buy your next vehicle with confidence.",
    },
  ];
}

export const financeLocationPages: Record<
  FinanceLocationKey,
  FinanceLocationPageConfig
> = {
  brampton: {
    cityKey: "brampton",
    city: "Brampton",
    cityDisplay: "Brampton",
    slug: "finance-brampton",
    heading: "Used Car Financing in Brampton",
    welcomeHeading: "Welcome to GR Cars",
    welcomeBody:
      "GR Cars is an OMVIC licensed dealer and a proud member of the Used Car Dealers Association (UCDA) so you can buy your next vehicle with confidence. At GR Cars we proudly sell used cars to customers from Brampton, Ontario including Toronto, Mississauga, Etobicoke, Milton, Caledon, Oakville, Bolton, Guelph, Kitchener, Burlington, Waterloo and surrounding areas.",
    faqHeading: "Frequently Asked Questions About Used Car Financing in Brampton",
    faqs: buildCityFaqs("Brampton", "Brampton", true),
    meta: {
      url: "https://www.grcars.ca/finance-brampton",
      canonical: "https://www.grcars.ca/finance-brampton",
      title: "Used Car Financing Brampton | GR Cars",
      description:
        "Apply for fast used car financing in Brampton with GR Cars. Good, bad, or no credit welcome. Same-day approvals from an OMVIC-licensed dealership.",
      ogTitle: "Used Car Financing in Brampton | GR Cars",
    },
  },

  london: {
    cityKey: "london",
    city: "London",
    cityDisplay: "London, Ontario",
    slug: "finance-london",
    heading: "Used Car Financing in London, Ontario",
    welcomeHeading: "Welcome to GR Cars",
    welcomeBody:
      "GR Cars is an OMVIC licensed dealer and a proud member of the Used Car Dealers Association (UCDA) so you can buy your next vehicle with confidence. At GR Cars we proudly sell and finance used cars for customers from London, Ontario as well as Brampton, Toronto, Mississauga, Kitchener, Waterloo, Guelph, Hamilton, and surrounding areas.",
    faqHeading:
      "Frequently Asked Questions About Used Car Financing in London, Ontario",
    faqs: buildCityFaqs("London", "London, Ontario", false),
    meta: {
      url: "https://www.grcars.ca/finance-london",
      canonical: "https://www.grcars.ca/finance-london",
      title: "Used Car Financing London, Ontario | GR Cars",
      description:
        "Apply for fast used car financing in London, Ontario with GR Cars. Good, bad, or no credit welcome. Same-day approvals from an OMVIC-licensed dealership.",
      ogTitle: "Used Car Financing in London, Ontario | GR Cars",
    },
  },

  kitchener: {
    cityKey: "kitchener",
    city: "Kitchener",
    cityDisplay: "Kitchener",
    slug: "finance-kitchener",
    heading: "Used Car Financing in Kitchener",
    welcomeHeading: "Welcome to GR Cars",
    welcomeBody:
      "GR Cars is an OMVIC licensed dealer and a proud member of the Used Car Dealers Association (UCDA) so you can buy your next vehicle with confidence. At GR Cars we proudly sell and finance used cars for customers from Kitchener, Ontario including Waterloo, Guelph, Cambridge, Brampton, Mississauga, Toronto, and surrounding areas.",
    faqHeading:
      "Frequently Asked Questions About Used Car Financing in Kitchener",
    faqs: buildCityFaqs("Kitchener", "Kitchener", false),
    meta: {
      url: "https://www.grcars.ca/finance-kitchener",
      canonical: "https://www.grcars.ca/finance-kitchener",
      title: "Used Car Financing Kitchener | GR Cars",
      description:
        "Apply for fast used car financing in Kitchener with GR Cars. Good, bad, or no credit welcome. Same-day approvals from an OMVIC-licensed dealership.",
      ogTitle: "Used Car Financing in Kitchener | GR Cars",
    },
  },

  hamilton: {
    cityKey: "hamilton",
    city: "Hamilton",
    cityDisplay: "Hamilton",
    slug: "finance-hamilton",
    heading: "Used Car Financing in Hamilton",
    welcomeHeading: "Welcome to GR Cars",
    welcomeBody:
      "GR Cars is an OMVIC licensed dealer and a proud member of the Used Car Dealers Association (UCDA) so you can buy your next vehicle with confidence. At GR Cars we proudly sell and finance used cars for customers from Hamilton, Ontario including Burlington, Oakville, Stoney Creek, Ancaster, Brampton, Mississauga, and surrounding areas.",
    faqHeading:
      "Frequently Asked Questions About Used Car Financing in Hamilton",
    faqs: buildCityFaqs("Hamilton", "Hamilton", false),
    meta: {
      url: "https://www.grcars.ca/finance-hamilton",
      canonical: "https://www.grcars.ca/finance-hamilton",
      title: "Used Car Financing Hamilton | GR Cars",
      description:
        "Apply for fast used car financing in Hamilton with GR Cars. Good, bad, or no credit welcome. Same-day approvals from an OMVIC-licensed dealership.",
      ogTitle: "Used Car Financing in Hamilton | GR Cars",
    },
  },

  barrie: {
    cityKey: "barrie",
    city: "Barrie",
    cityDisplay: "Barrie",
    slug: "finance-barrie",
    heading: "Used Car Financing in Barrie",
    welcomeHeading: "Welcome to GR Cars",
    welcomeBody:
      "GR Cars is an OMVIC licensed dealer and a proud member of the Used Car Dealers Association (UCDA) so you can buy your next vehicle with confidence. At GR Cars we proudly sell and finance used cars for customers from Barrie, Ontario including Simcoe County, Brampton, Toronto, Mississauga, Vaughan, and surrounding areas.",
    faqHeading: "Frequently Asked Questions About Used Car Financing in Barrie",
    faqs: buildCityFaqs("Barrie", "Barrie", false),
    meta: {
      url: "https://www.grcars.ca/finance-barrie",
      canonical: "https://www.grcars.ca/finance-barrie",
      title: "Used Car Financing Barrie | GR Cars",
      description:
        "Apply for fast used car financing in Barrie with GR Cars. Good, bad, or no credit welcome. Same-day approvals from an OMVIC-licensed dealership.",
      ogTitle: "Used Car Financing in Barrie | GR Cars",
    },
  },

  kingston: {
    cityKey: "kingston",
    city: "Kingston",
    cityDisplay: "Kingston",
    slug: "finance-kingston",
    heading: "Used Car Financing in Kingston",
    welcomeHeading: "Welcome to GR Cars",
    welcomeBody:
      "GR Cars is an OMVIC licensed dealer and a proud member of the Used Car Dealers Association (UCDA) so you can buy your next vehicle with confidence. At GR Cars we proudly sell and finance used cars for customers from Kingston, Ontario including Eastern Ontario, Brampton, Toronto, Mississauga, and surrounding areas.",
    faqHeading:
      "Frequently Asked Questions About Used Car Financing in Kingston",
    faqs: buildCityFaqs("Kingston", "Kingston", false),
    meta: {
      url: "https://www.grcars.ca/finance-kingston",
      canonical: "https://www.grcars.ca/finance-kingston",
      title: "Used Car Financing Kingston | GR Cars",
      description:
        "Apply for fast used car financing in Kingston with GR Cars. Good, bad, or no credit welcome. Same-day approvals from an OMVIC-licensed dealership.",
      ogTitle: "Used Car Financing in Kingston | GR Cars",
    },
  },
};

export function getFinanceLocationPage(
  cityKey: FinanceLocationKey
): FinanceLocationPageConfig {
  return financeLocationPages[cityKey];
}

export function buildFinanceSchemas(data: FinanceLocationPageConfig) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    serviceType: "Used car financing / auto loans",
    name: `Used Car Financing in ${data.cityDisplay}`,
    url: data.meta.url,
    areaServed: {
      "@type": "City",
      name: data.city,
      containedInPlace: {
        "@type": "State",
        name: "Ontario",
      },
    },
    provider: {
      "@type": "AutoDealer",
      name: "GR Cars",
      url: "https://www.grcars.ca",
      telephone: "+1-905-247-8040",
      address: {
        "@type": "PostalAddress",
        streetAddress: "316 Orenda Rd",
        addressLocality: "Brampton",
        addressRegion: "ON",
        postalCode: "L6T 1G1",
        addressCountry: "CA",
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.grcars.ca/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Finance",
        item: "https://www.grcars.ca/finance",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.cityDisplay,
        item: data.meta.url,
      },
    ],
  };

  return { serviceSchema, faqSchema, breadcrumbSchema };
}

export async function getFinanceLocationMetadata(
  cityKey: FinanceLocationKey
): Promise<Metadata> {
  const data = getFinanceLocationPage(cityKey);
  const appConfig = await getAppConfig();
  const safeD = getSafeDealershipConfig(appConfig.dealership);
  const images = [safeD.dealership_logo];

  return {
    title: data.meta.title,
    description: data.meta.description,
    metadataBase: new URL("https://www.grcars.ca"),
    alternates: {
      canonical: data.meta.canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: data.meta.ogTitle,
      description: data.meta.description,
      url: data.meta.url,
      siteName: "GR Cars",
      locale: "en_CA",
      images,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.meta.ogTitle,
      description: data.meta.description,
      images,
    },
  };
}
