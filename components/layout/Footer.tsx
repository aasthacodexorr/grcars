"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import zlogo from "@/assets/brand/zlogo.png";
import { useAppConfig } from "@/app/providers";
import { fallbackValue, defaultAppConfig } from "@/lib/appConfig";
import logo from "@/assets/brand/Gr-logo.png";
import facebook from "@/assets/social/fb.png";
import instagram from "@/assets/social/insta-1.png";
import { useHideSiteChrome } from "@/lib/standaloneRoutes";

const Footer = () => {
  const appConfig = useAppConfig();
  const defaultD = defaultAppConfig.dealership;
  const d = appConfig.dealership;
  const pathname = usePathname();
  const hideChrome = useHideSiteChrome();

  const safeD = {
    dealership_name: fallbackValue(d.dealership_name, defaultD.dealership_name),
    dealership_logo: fallbackValue(d.dealership_logo, defaultD.dealership_logo),
    social_media_facebook: fallbackValue(d.social_media_facebook, defaultD.social_media_facebook),
    social_media_instagram: fallbackValue(d.social_media_instagram, defaultD.social_media_instagram),
    social_media_linkedin: fallbackValue(d.social_media_linkedin, defaultD.social_media_linkedin),
    social_media_x: fallbackValue(d.social_media_x, defaultD.social_media_x),
  };

  const handleInventoryClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname.startsWith("/inventory") && href.startsWith("/inventory")) {
      e.preventDefault();
      window.location.href = href;
    }
  };

  const googleMapsUrl = "https://www.google.com/maps/place/Gedi+Route+Cars/@43.7055262,-79.6938153,4367m/data=!3m1!1e3!4m6!3m5!1s0x882b3f18084db7a7:0x703d924801f6b7fa!8m2!3d43.7016063!4d-79.702997!16s%2Fg%2F11kr86czzy?entry=ttu&g_ep=EgoyMDI2MDgyMy4wIKXMDSoASAFQAw%3D%3D";

  // Define an interface for the section objects
  interface FooterSection {
    title: string;
    links: { label: string; href: string; forceReload?: boolean; external?: boolean }[];
    hasUnderline?: boolean;
    hasDirectionButton?: boolean;
    hasExtraTopSpacing?: boolean;
    responsiveOrder?: number;
  }

  interface FooterColumn {
    sections: FooterSection[];
  }

  // Structured columns array for dynamic mapping with explicit type annotation
  const footerColumns: FooterColumn[] = [
    {
      sections: [
        {
          title: "QUICK LINKS",
          responsiveOrder: 1,
          links: [
            { label: "INVENTORY", href: "/inventory" },
            { label: "SELL / TRADE", href: "/trade-in-my-car" },
            { label: "APPLY FOR FINANCING", href: "/finance" },
            { label: "TIRE & RIMS", href: "https://www.grwheels.ca/" },
            { label: "PAYMENT CALCULATOR", href: "/payment-calculator" },
            { label: "ABOUT US", href: "/about-us" },
            { label: "BLOG", href: "https://blog.grcars.ca/" },
            { label: "CERTIFIED", href: "/certified" },
            { label: "CONTACT", href: "/contact-us" },
          ],
        },
      ]
    },

    {
      sections: [
        {
          title: "SHOP NOW",
          responsiveOrder: 2,
          links: [
            { label: "AUDI", href: "/inventory/audi" },
            { label: "BMW", href: "/inventory/bmw" },
            { label: "CADILLAC", href: "/inventory/cadillac" },
            { label: "CHEVROLET", href: "/inventory/chevrolet" },
            { label: "CHRYSLER", href: "/inventory/chrysler" },
            { label: "DODGE", href: "/inventory/dodge" },
            { label: "FORD", href: "/inventory/ford" },
            { label: "GMC", href: "/inventory/gmc" },
          ],
        },
      ],
    },

    {
      sections: [
        {
          title: "BROWSE BY LOCATION",
          responsiveOrder: 3,
          links: [
            { label: "USED CARS IN TORONTO", href: "/inventory/used-cars-toronto", external: false },
            { label: "USED CARS IN BRAMPTON", href: "/inventory/used-cars-brampton", external: false },
            { label: "USED CARS IN MISSISSAUGA", href: "/inventory/used-cars-mississauga", external: false },
            { label: "USED CARS IN MILTON", href: "/inventory/used-cars-milton", external: false },
            { label: "USED CARS IN CALEDON", href: "/inventory/used-cars-caledon", external: false },
          ],
        },
      ],
    },

    {
      sections: [
        {
          title: "SELL MY CAR",
          responsiveOrder: 4,
          links: [
            { label: "SELL MY CAR IN TORONTO", href: "/sell-my-car-toronto", external: false },
            { label: "SELL MY CAR IN BRAMPTON", href: "/sell-my-car-brampton", external: false },
            { label: "SELL MY CAR IN MISSISSAUGA", href: "/sell-my-car-mississauga", external: false },
            { label: "SELL MY CAR IN MILTON", href: "/sell-my-car-milton", external: false },
            { label: "SELL MY CAR IN CALEDON", href: "/sell-my-car-caledon", external: false },
          ],
        },
      ],
    },
  ];

  if (hideChrome) {
    return null;
  }

  return (
    <footer className="site-chrome-footer w-full font-sans">
      <div className={`max-w-[2050px] mx-auto bg-[#101827] text-white px-8 pt-8 ${pathname === "/certified" ? "pb-24" : "pb-6"} sm:px-12 lg:px-14`}>

        {/* Main Grid: Brand & Contact Column + 4 Nav Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 pb-8 border-b border-gray-800/80">

          {/* Brand, Contact Info, Call Us & Social Column */}
          <div className="contents lg:col-span-1 lg:flex lg:flex-col lg:gap-6">
            <Link href="/" className="inline-block order-0 lg:order-none">
              <div className="rounded-full -mt-4 flex items-center justify-start -ml-4">
                <img src={logo?.src} alt="GR Cars Logo" width={"220"} />
              </div>
            </Link>

            {/* Contact Info */}
            <div className="order-5 lg:order-none">
              <h3 className="text-[18px] font-bold text-white tracking-wide mb-3">
                CONTACT INFO
              </h3>
              <ul className="space-y-2 text-[14px] text-gray-200 font-sans">
                <li>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors block leading-relaxed"
                  >
                    316 ORENDA RD,
                    <br />
                    BRAMPTON ON,
                    <br />
                    L6T 1G1
                  </a>
                </li>
              </ul>
              <div className="mt-4 hidden lg:block">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#0080ff] hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-full text-sm transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Call Us */}
            <div className="order-6 lg:order-none">
              <h3 className="text-[18px] font-bold text-white tracking-wide mb-2">
                CALL US
              </h3>
              <a
                href="tel:+19052478040"
                className="text-[14px] text-gray-200 hover:text-white transition-colors inline-block"
              >
                Sales: 1-(905)-247-8040
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-1 text-gray-200 order-7 lg:order-none">
              <a href={safeD.social_media_facebook || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Facebook">
                <Image
                  src={facebook}
                  alt="Facebook"
                  width={23}
                  height={23}
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                  }}
                />
              </a>
              <a href={safeD.social_media_instagram || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
                <Image
                  src={instagram}
                  alt="Instagram"
                  width={23}
                  height={23}
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                  }}
                />
              </a>
            </div>
          </div>

          {/* Dynamic Nav Columns */}
          {footerColumns.map((col, colIdx) => (
            <div key={colIdx} className="contents space-y-0 lg:block lg:space-y-8">
              {col.sections.map((sec, secIdx) => (
                <div
                  key={secIdx}
                  className={sec.hasExtraTopSpacing ? "lg:pt-14" : undefined}
                  style={{ order: sec.responsiveOrder }}
                >
                  <div className="mb-3">
                    <h3 className="text-[18px] font-bold text-white tracking-wide inline-block">
                      {sec.title}
                    </h3>
                  </div>
                  <ul className="space-y-3 text-[14px] font-sans">
                    {sec.links.map((link, linkIdx) => {
                      const isExternal = link.external || link.href.startsWith("http");
                      return (
                        <li key={linkIdx}>
                          <a
                            href={link.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            onClick={(e) => {
                              if ("forceReload" in link && link.forceReload) {
                                handleInventoryClick(e, link.href);
                              } else if (pathname === link.href || pathname === `${link.href}/`) {
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }
                            }}
                            className="hover:text-white transition-colors flex items-center"
                          >
                            {link.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Copyright and Legal Terms */}
        <div className="pt-6 space-y-3 text-[15px] text-white">
          <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-xs sm:text-sm text-white">
            <p>Copyright © {new Date().getFullYear()} GR Cars Inc. All Rights Reserved.</p>
            <div className="flex items-center justify-center text-center gap-1 w-full sm:text-left sm:w-auto">
              <span>Powered by</span>
              <a href="https://www.zopdealer.com/" target="_blank" rel="noopener noreferrer">
                <Image src={zlogo} alt="Zop Dealer" width={18} height={18} className="w-auto h-3.5 object-contain" />
              </a>
            </div>
          </div>

          <div className="flex lg:flex-wrap items-center gap-x-2 text-white font-medium text-sm">
            <Link href="/privacy-policy" className="hover:underline hover:text-white">Privacy Policy</Link>
            <span className="text-gray-600">|</span>
            <Link href="/terms-conditions/" className="hover:underline hover:text-white">Terms & Conditions</Link>
            <span className="text-gray-600">|</span>
            <Link target="_blank" href="/sitemap" className="hover:underline hover:text-white">Site Map</Link>
            <span className="text-gray-600">|</span>
            <Link target="_blank" href="/lowest-price-guaranteed" className="hover:underline hover:text-white">Lowest Price Guaranteed</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;