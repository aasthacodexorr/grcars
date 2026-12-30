"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export const STANDALONE_FINANCE_ROUTES = [
  "/finance/brampton",
  "/finance/london",
  "/finance/kitchener",
  "/finance/hamilton",
  "/finance/barrie",
  "/finance/kingston",
] as const;

export const FINANCE_THANK_YOU_ROUTES = [
  "/thank-you-finance",
  "/thank-you",
] as const;

export const AD_FINANCE_STORAGE_KEY = "grcars_from_finance_ad";
export const HIDE_CHROME_CLASS = "hide-site-chrome";

function normalizePathname(pathname: string | null | undefined): string {
  if (!pathname) return "";
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function isStandaloneFinanceRoute(
  pathname: string | null | undefined
): boolean {
  const normalized = normalizePathname(pathname);
  return (STANDALONE_FINANCE_ROUTES as readonly string[]).includes(normalized);
}

export function isFinanceThankYouRoute(
  pathname: string | null | undefined
): boolean {
  const normalized = normalizePathname(pathname);
  return (FINANCE_THANK_YOU_ROUTES as readonly string[]).includes(normalized);
}

/**
 * Returns true when global Header / Footer should be hidden:
 * - Always true on standalone /finance/{city} ad landing pages
 * - True on thank-you routes when the user came from a /finance/{city} ad page
 *
 * Syncs with `html.hide-site-chrome` set by the inline head script in app/layout.tsx
 * so there is zero flash of header/footer on initial load or redirect.
 */
export function useHideSiteChrome(): boolean {
  const pathname = usePathname();
  const isStandalone = isStandaloneFinanceRoute(pathname);
  const isThankYou = isFinanceThankYouRoute(pathname);
  const [fromAdFinance, setFromAdFinance] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      let shouldHide = false;

      if (isStandalone) {
        window.sessionStorage.setItem(AD_FINANCE_STORAGE_KEY, "1");
        setFromAdFinance(true);
        shouldHide = true;
      } else if (isThankYou) {
        const stored =
          window.sessionStorage.getItem(AD_FINANCE_STORAGE_KEY) === "1";
        setFromAdFinance(stored);
        shouldHide = stored;
      } else {
        setFromAdFinance(false);
        shouldHide = false;
      }

      document.documentElement.classList.toggle(HIDE_CHROME_CLASS, shouldHide);
    } catch {
      setFromAdFinance(false);
      document.documentElement.classList.toggle(HIDE_CHROME_CLASS, isStandalone);
    }
  }, [isStandalone, isThankYou]);

  return isStandalone || (isThankYou && fromAdFinance);
}
