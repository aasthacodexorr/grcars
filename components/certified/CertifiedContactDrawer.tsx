"use client";

import React, { useEffect, useState } from "react";
import { X, Mail, Phone, Check } from "lucide-react";
import { toast } from "sonner";
import { getConstants } from "@/constants";
import { useAppConfig } from "@/app/providers";

interface CertifiedContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

const MAX_MESSAGE_LENGTH = 300;

export default function CertifiedContactDrawer({ open, onClose }: CertifiedContactDrawerProps) {
  const appConfig = useAppConfig();
  const { EMAIL_1, PHONE_NUMBER, PHONE_HREF, SITE_CONFIG } = getConstants(appConfig);

  const [inquiryType, setInquiryType] = useState("General inquiry");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredMethod, setPreferredMethod] = useState<"Text" | "Email">("Text");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const remainingChars = MAX_MESSAGE_LENGTH - message.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() && !email.trim()) {
      toast.error("Please enter a phone number or email address so we can reach you.");
      return;
    }
    setSubmitted(true);
    toast.success("Question received! One of our specialists will get back to you shortly.");
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact GR Cars specialist"
      className="fixed inset-0 z-[100] flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl md:p-8"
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
              onClick={resetAndClose}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/5 text-[var(--cert-ink)] transition-colors hover:bg-black/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {submitted ? (
            <div className="flex flex-col items-start gap-4 rounded-[20px] bg-[#e8f9f3] p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#00af66] text-white">
                <Check className="h-5 w-5" />
              </span>
              <div>
                <h4 className="font-sans text-[19px] font-bold tracking-[0.01em] text-[var(--cert-ink)]">
                  We got your question
                </h4>
                <p className="mt-1 font-sans text-[15px] leading-6 tracking-[0.01em] text-[var(--cert-body)]">
                  A {SITE_CONFIG?.dealership.name || "GR Cars"} specialist will reach out via{" "}
                  <span className="font-semibold">{preferredMethod}</span> shortly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#0066cc] px-5 text-[15px] font-semibold tracking-[0.01em] text-white transition-colors hover:bg-[#0052a3]"
              >
                Send another question
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Inquiry Type */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cert-inquiry-type"
                  className="font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--cert-muted)]"
                >
                  Topic
                </label>
                <select
                  id="cert-inquiry-type"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="h-12 w-full rounded-2xl border border-black/10 bg-[#f5f5f5] px-4 font-sans text-[15px] font-medium tracking-[0.01em] text-[var(--cert-ink)] focus:border-[#0066cc] focus:bg-white focus:outline-none"
                >
                  <option value="General inquiry">General inquiry</option>
                  <option value="150-point inspection">150-point inspection</option>
                  <option value="6-month warranty & exchange">6-month warranty &amp; 10-day exchange</option>
                  <option value="CARFAX report request">CARFAX report request</option>
                </select>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cert-phone"
                  className="font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--cert-muted)]"
                >
                  Phone (optional)
                </label>
                <input
                  id="cert-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(905) 555-0123"
                  className="h-12 w-full rounded-2xl border border-black/10 bg-[#f5f5f5] px-4 font-sans text-[15px] tracking-[0.01em] text-[var(--cert-ink)] placeholder:text-black/35 focus:border-[#0066cc] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cert-email"
                  className="font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--cert-muted)]"
                >
                  Email
                </label>
                <input
                  id="cert-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-2xl border border-black/10 bg-[#f5f5f5] px-4 font-sans text-[15px] tracking-[0.01em] text-[var(--cert-ink)] placeholder:text-black/35 focus:border-[#0066cc] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Preferred Contact Radio Pills */}
              <div className="flex flex-col gap-2">
                <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--cert-muted)]">
                  Preferred contact
                </span>
                <div role="radiogroup" aria-label="Preferred contact method" className="grid grid-cols-2 gap-2">
                  {(["Text", "Email"] as const).map((method) => {
                    const active = preferredMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setPreferredMethod(method)}
                        className={`h-11 cursor-pointer rounded-full text-[15px] font-semibold tracking-[0.01em] transition-colors ${
                          active
                            ? "bg-[#0066cc] text-white"
                            : "bg-[#f5f5f5] text-[var(--cert-ink)] hover:bg-black/10"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message + Character Counter */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="cert-message"
                    className="font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--cert-muted)]"
                  >
                    Message (optional)
                  </label>
                  <span className="font-sans text-[13px] tracking-[0.01em] text-[var(--cert-muted)]">
                    {remainingChars} characters left
                  </span>
                </div>
                <textarea
                  id="cert-message"
                  rows={4}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about a vehicle, inspection item, warranty coverage..."
                  className="w-full resize-none rounded-2xl border border-black/10 bg-[#f5f5f5] p-4 font-sans text-[15px] tracking-[0.01em] text-[var(--cert-ink)] placeholder:text-black/35 focus:border-[#0066cc] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-[#0066cc] text-[15px] font-semibold tracking-[0.01em] text-white shadow-[0_8px_20px_rgba(0,102,204,0.28)] transition-colors hover:bg-[#0052a3]"
              >
                Send
              </button>
            </form>
          )}
        </div>

        {/* Direct Call / Email Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-black/10 pt-6">
          <a
            href={`mailto:${EMAIL_1}`}
            className="flex flex-col gap-2 rounded-2xl bg-[#f5f5f5] p-4 transition-colors hover:bg-black/[0.07]"
          >
            <Mail className="h-5 w-5 text-[#0066cc]" />
            <div>
              <p className="font-sans text-[15px] font-semibold tracking-[0.01em] text-[var(--cert-ink)]">Email us</p>
              <p className="truncate font-sans text-[13px] tracking-[0.01em] text-[var(--cert-muted)]">{EMAIL_1}</p>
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
