"use client";

import React, { useEffect, useState } from "react";
import { X, Mail, Phone } from "lucide-react";
import { getConstants } from "@/constants";
import { useAppConfig } from "@/app/providers";
import { useIframeUrl } from "@/utils/urlHelpers";

interface CertifiedContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

const DEFAULT_IFRAME_HEIGHT = 540;

export default function CertifiedContactDrawer({ open, onClose }: CertifiedContactDrawerProps) {
  const appConfig = useAppConfig();
  const { EMAIL_1, PHONE_NUMBER, PHONE_HREF, SITE_CONFIG } = getConstants(appConfig);
  const iframeSrc = useIframeUrl(SITE_CONFIG?.urls.contactUsBaseUrl);
  const [iframeHeight, setIframeHeight] = useState(DEFAULT_IFRAME_HEIGHT);

  const contactEmail = !EMAIL_1 || EMAIL_1 === "support@example.com" ? "sales@grcars.ca" : EMAIL_1;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://gediroute.zopsoftware.com") return;
      const data = event.data;
      if (
        data &&
        typeof data === "object" &&
        data.type === "css" &&
        data.element_id === "contact_us" &&
        typeof data.value === "number"
      ) {
        setIframeHeight(Math.max(Math.ceil(data.value), 400));
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact GR Cars specialist"
      className="fixed inset-0 z-[100] flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[410px] flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl md:px-6 md:py-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-6">
          {/* Drawer Header */}
          <div className="flex items-center justify-between">
            <h3 className="font-sans text-[25px] font-bold tracking-[0.01em] text-[var(--cert-ink)]">
              Contact
            </h3>
            <button
              type="button"
              aria-label="Close contact drawer"
              onClick={onClose}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/[0.06] text-[var(--cert-ink)] transition-colors hover:bg-black/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-sans text-[30px] leading-[36px] font-bold tracking-[-0.02em] text-[var(--cert-ink)] md:text-[34px] md:leading-[40px]">
              We&apos;re here to help
            </h4>
            <p className="max-w-[350px] font-sans text-[16px] leading-7 tracking-[0.01em] text-[var(--cert-muted)]">
              Fill out the form below, and one of our experts will contact you shortly.
            </p>
          </div>

          {/* Zopsoftware Contact Form Iframe */}
          <div className="w-full overflow-hidden rounded-2xl bg-white">
            <iframe
              id="contact_us"
              key={iframeSrc}
              src={iframeSrc}
              name="iframe_contact_drawer"
              title="Contact Form"
              scrolling="no"
              className="block w-full max-w-full border-0 bg-transparent"
              style={{
                width: "100%",
                height: `${iframeHeight}px`,
                border: "none",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Direct Call / Email Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-black/10 pt-6">
          <a
            href={`mailto:${contactEmail}`}
            className="flex flex-col gap-2 rounded-2xl bg-[#f5f5f5] p-4 transition-colors hover:bg-black/[0.07]"
          >
            <Mail className="h-5 w-5 text-[#0066cc]" />
            <div>
              <p className="font-sans text-[15px] font-semibold tracking-[0.01em] text-[var(--cert-ink)]">Email us</p>
              <p className="truncate font-sans text-[13px] tracking-[0.01em] text-[var(--cert-muted)]">{contactEmail}</p>
            </div>
          </a>

          <a
            href={PHONE_HREF}
            className="flex flex-col gap-2 rounded-2xl bg-[#f5f5f5] p-4 transition-colors hover:bg-black/[0.07]"
          >
            <Phone className="h-5 w-5 text-[#0066cc]" />
            <div>
              <p className="font-sans text-[15px] font-semibold tracking-[0.01em] text-[var(--cert-ink)]">Call us</p>
              <p className="truncate font-sans text-[13px] tracking-[0.01em] text-[var(--cert-muted)]">{PHONE_NUMBER}</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
