/**
 * Centralized Tracking Configuration
 *
 * Controls all analytics, pixel, and tag manager scripts across environments.
 *
 * - Set NEXT_PUBLIC_ENABLE_TRACKING=true ONLY for LIVE production builds.
 * - Set NEXT_PUBLIC_ENABLE_TRACKING=false (or omit) for Vercel and non-LIVE builds.
 *
 * Note: Next.js embeds NEXT_PUBLIC_* variables at build time.
 * Always build separately for Vercel (disabled) and LIVE (enabled).
 */

export const isTrackingEnabled: boolean =
  process.env.NEXT_PUBLIC_ENABLE_TRACKING === "true";

/**
 * Existing tracking IDs preserved from the project.
 */
export const TRACKING_IDS = {
  gtmId: "GTM-W877TL97",
  gaId: "G-2PNJ1RNLQD",
  metaPixelId: "2104624033797215",
} as const;

/**
 * Default allowlist of verified LIVE production hostnames.
 * Override or extend via NEXT_PUBLIC_LIVE_DOMAINS (comma-separated) if needed.
 */
const DEFAULT_LIVE_DOMAINS: readonly string[] = [
  "grcars.ca",
  "www.grcars.ca",
];

function parseConfiguredDomains(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((domain) => normalizeHostname(domain))
    .filter(Boolean);
}

export function normalizeHostname(hostOrUrl: string): string {
  return hostOrUrl
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .split(":")[0];
}

const configuredDomains = parseConfiguredDomains(
  process.env.NEXT_PUBLIC_LIVE_DOMAINS
);

export const LIVE_DOMAINS: readonly string[] =
  configuredDomains.length > 0 ? configuredDomains : DEFAULT_LIVE_DOMAINS;

/**
 * Validates that a hostname is an exact match in the LIVE production allowlist.
 * Prevents tracking from initializing on localhost, preview URLs, or *.vercel.app.
 */
export function isLiveProductionDomain(hostname?: string | null): boolean {
  if (!hostname) return false;
  const normalized = normalizeHostname(hostname);
  if (!normalized) return false;
  return LIVE_DOMAINS.includes(normalized);
}

/**
 * Combined guard: tracking must be enabled via env var AND on a verified LIVE domain.
 */
export function shouldEnableTracking(hostname?: string | null): boolean {
  return isTrackingEnabled && isLiveProductionDomain(hostname);
}
