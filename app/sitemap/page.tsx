'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Footer, Header } from '@/components/layout';
import { useAppConfig } from '@/app/providers';
import { BLOG_POSTS_LIST, getBlogBaseUrl, getBlogUrl } from '@/lib/blogConfig';

interface SitemapUrl {
  loc: string;
  lastmod: string;
}

interface SitemapLink {
  label: string;
  url: string;
  lastmod?: string;
}

function extractVehicleTitle(url: string): string {
  try {
    const pathname = new URL(url).pathname;
    const match = pathname.match(/^\/inventory\/([^/]+)/);

    if (!match) return '';

    const slug = match[1];
    const parts = slug.split('-');

    // Handle new format: {id}-{year}-{make}-{model}-{trim}
    // Example: 2578-2025-toyota-camry-hybrid-se-upgrade-awd
    // Remove the first part if it's a numeric ID
    let titleParts = parts;
    if (parts.length > 0 && /^\d+$/.test(parts[0])) {
      titleParts = parts.slice(1);
    }

    if (!titleParts.length) return '';

    return titleParts
      .map(
        (part) =>
          part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
      )
      .join(' ');
  } catch {
    return '';
  }
}

function extractVehicleIdFromUrl(url: string): string {
  try {
    const pathname = new URL(url).pathname;
    const match = pathname.match(/^\/inventory\/([^/]+)/);
    if (!match) return '';
    const firstPart = match[1].split('-')[0];
    return /^\d+$/.test(firstPart) ? firstPart : '';
  } catch {
    return '';
  }
}

async function fetchInventoryTitleMap(
  host?: string,
  collection?: string,
  apiKey?: string
): Promise<Map<string, string>> {
  const titleMap = new Map<string, string>();
  if (!host || !collection || !apiKey) return titleMap;

  try {
    const perPage = 250;
    let page = 1;
    let totalFound = Infinity;

    while ((page - 1) * perPage < totalFound && page <= 10) {
      const res = await fetch(
        `https://${host}/collections/${collection}/documents/search?q=*&per_page=${perPage}&page=${page}&include_fields=id,inventory_id,year,make,model,trim`,
        {
          headers: { 'X-TYPESENSE-API-KEY': apiKey },
          cache: 'no-store',
        }
      );
      if (!res.ok) break;
      const data = await res.json();
      totalFound = typeof data.found === 'number' ? data.found : 0;
      const hits = Array.isArray(data.hits) ? data.hits : [];
      if (hits.length === 0) break;

      for (const hit of hits) {
        const doc = hit?.document;
        if (!doc) continue;
        const title = [doc.year, doc.make, doc.model, doc.trim]
          .map((part) => (part != null ? String(part).trim() : ''))
          .filter(Boolean)
          .join(' ');
        if (!title) continue;

        if (doc.id != null) titleMap.set(String(doc.id).trim(), title);
        if (doc.inventory_id != null) titleMap.set(String(doc.inventory_id).trim(), title);
      }
      page += 1;
    }
  } catch (err) {
    console.warn('Sitemap Typesense title lookup failed, falling back to URL slugs:', err);
  }

  return titleMap;
}

function getInventoryListings(
  urls: SitemapUrl[],
  titleMap: Map<string, string>
): SitemapLink[] {
  return urls
    .filter(({ loc }) => {
      try {
        const pathname = new URL(loc).pathname;

        return (
          pathname.startsWith('/inventory/') &&
          pathname !== '/inventory/' &&
          !loc.includes('?')
        );
      } catch {
        return false;
      }
    })
    .map(({ loc, lastmod }) => {
      const id = extractVehicleIdFromUrl(loc);
      const label = (id && titleMap.get(id)) || extractVehicleTitle(loc);
      return {
        label,
        url: loc,
        lastmod,
      };
    })
    .filter((item) => item.label)
    .sort((a, b) => a.label.localeCompare(b.label));
}

export default function SitemapPage() {
  const appConfig = useAppConfig();
  const [inventoryListings, setInventoryListings] = useState<SitemapLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [blogBaseUrl, setBlogBaseUrl] = useState('https://blog.grcars.ca');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setBlogBaseUrl(getBlogBaseUrl(window.location.hostname));
    }

    const fetchSitemap = async () => {
      try {
        const [response, titleMap] = await Promise.all([
          fetch('/api/sitemap', {
            cache: 'no-store',
          }),
          fetchInventoryTitleMap(
            appConfig?.site?.typesense_host,
            appConfig?.site?.collection,
            appConfig?.site?.inventory_search_only_key
          ),
        ]);

        if (!response.ok) {
          throw new Error('Failed to fetch sitemap');
        }

        const data = await response.json();
        const xmlText = data.xml;

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'application/xml');

        if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
          throw new Error('Failed to parse XML');
        }

        const urls: SitemapUrl[] = [];
        const urlElements = xmlDoc.getElementsByTagName('url');

        for (let i = 0; i < urlElements.length; i++) {
          const locElement = urlElements[i].getElementsByTagName('loc')[0];
          const lastmodElement = urlElements[i].getElementsByTagName('lastmod')[0];

          if (locElement?.textContent) {
            urls.push({
              loc: locElement.textContent.trim(),
              lastmod: lastmodElement?.textContent?.trim() || '',
            });
          }
        }

        setInventoryListings(getInventoryListings(urls, titleMap));
      } catch (err) {
        console.error('Sitemap error:', err);
        setError(
          err instanceof Error ? err.message : 'Failed to load sitemap'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSitemap();
  }, [appConfig?.site?.typesense_host, appConfig?.site?.collection, appConfig?.site?.inventory_search_only_key]);

  return (
    <>
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-0 py-10 md:py-14 lg:mt-18 mt-40">

          {/* Main H1 Page Heading */}
          <div className="mb-4">
            <h1 className="text-[28px] font-bold text-gray-900">
              Sitemap
            </h1>
          </div>

          <div className="space-y-12">

            {/* Top Navigation Links Section */}
            <section>
              <div className="flex flex-col space-y-3 text-gray-900">

                <Link
                  href="/inventory"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Search Cars</span>
                </Link>

                <Link
                  href="/trade-in-my-car"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Sell / Trade</span>
                </Link>

                <Link
                  href="/finance"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Apply for Financing</span>
                </Link>

                <a
                  href="https://www.grwheels.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Tire & Rims</span>
                </a>

                <Link
                  href="/payment-calculator"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Payment Calculator</span>
                </Link>

                <Link
                  href="/about-us"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">About Us</span>
                </Link>

                <a
                  href={blogBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Blog</span>
                </a>

                <Link
                  href="/contact-us"
                  className="w-fit transition-colors hover:text-gray-400"
                >
                  <span className="text-[16px] font-semibold uppercase">Contact</span>
                </Link>
              </div>
            </section>

            {/* Shop By Inventory (Formerly Inventory Listings) */}
            <section>
              <h2 className="text-[20px] font-semibold text-gray-900 mb-6">
                Shop by Inventory
              </h2>

              {loading && (
                <p className="text-lg text-gray-600">
                  Loading inventory...
                </p>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 max-w-xl">
                  <p>{error}</p>
                </div>
              )}

              {!loading && !error && inventoryListings.length > 0 && (
                <div className="flex flex-col space-y-3">
                  {inventoryListings.map((item, index) => (
                    <Link
                      key={`${item.url}-${index}`}
                      href={item.url}
                      className="text-lg text-brand-green hover:text-blue-800 transition-colors w-fit"
                      title={
                        item.lastmod
                          ? `Updated: ${new Date(item.lastmod).toLocaleDateString()}`
                          : undefined
                      }
                    >
                      <h3 className="font-normal text-lg">{item.label}</h3>
                    </Link>
                  ))}
                </div>
              )}

              {!loading && !error && inventoryListings.length === 0 && (
                <p className="text-lg text-gray-600">
                  No inventory listings found.
                </p>
              )}
            </section>

          </div>
        </div>
      </main>
      
    </>
  );
}
