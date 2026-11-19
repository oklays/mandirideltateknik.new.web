"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import Link from "next/link";
import * as gtag from "../lib/gtag";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const contacts = [
  {
    id: "whatsapp-sales-engineer-1",
    name: "Sales Engineer 1",
    phone: "6285220524098",
    description: "Konsultasi penawaran & produk",
  },
  {
    id: "whatsapp-se-1",
    name: "Technical Support",
    phone: "6289652480933",
    description: "Bantuan teknis & spesifikasi",
  },
  {
    id: "whatsapp-se-2",
    name: "Sales Engineering 2",
    phone: "6285811111856",
    description: "Konsultasi penawaran & produk",
  },
];

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const titleId = useId();

  const closePanel = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const trackClick = (name: string, phone: string) => {
    // Push to GTM dataLayer so Custom Event trigger fires in GTM
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "whatsapp_click",
        contact_name: name,
        phone_number: phone,
        event_label: `${name} (${phone})`,
      });
    }
    // Also send directly to GA4
    gtag.event("whatsapp_click", {
      method: "WhatsApp",
      contact_name: name,
      phone_number: phone,
      event_category: "engagement",
      event_label: `${name} (${phone})`,
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 z-50 flex flex-col-reverse items-end gap-4 sm:bottom-6 sm:right-6"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        aria-haspopup="dialog"
        className="inline-flex min-h-14 items-center gap-3 rounded-full bg-[#16c85e] px-6 py-3.5 text-white shadow-[0_8px_28px_rgba(22,200,94,0.28)] transition-[background-color,box-shadow,transform] hover:bg-[#12b653] hover:shadow-[0_10px_32px_rgba(22,200,94,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-200 focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="text-base font-bold tracking-wide">Contact Us</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-5 w-5 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="relative w-[380px] max-w-[calc(100vw-2rem)] rounded-[24px] border border-green-200 bg-[#fcfdff] shadow-[0_20px_60px_-12px_rgba(31,42,68,0.24)] before:absolute before:-bottom-2 before:right-8 before:h-4 before:w-4 before:rotate-45 before:border-b before:border-r before:border-green-200 before:bg-[#fcfdff]"
        >
          <div className="relative max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-[24px] p-4 sm:max-h-[calc(100dvh-9rem)] sm:p-5">
            <div className="mb-4 flex items-start gap-3 border-b border-slate-100 pb-4">
              <span aria-hidden="true" className="mt-2 h-3 w-3 shrink-0 rounded-full bg-[#16c85e] ring-4 ring-green-100" />
              <div className="min-w-0 flex-1">
                <h2 id={titleId} className="text-sm font-bold uppercase tracking-[0.1em] text-slate-800">
                  Customer Support
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Konsultasikan langsung via WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={closePanel}
                aria-label="Tutup daftar kontak"
                className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 motion-reduce:transition-none"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <ul className="space-y-3">
              {contacts.map((contact) => (
                <li key={contact.id}>
                  <Link
                    id={contact.id}
                    href={`https://wa.me/${contact.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick(contact.name, contact.phone)}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-[0_2px_4px_rgba(31,42,68,0.05)] transition-[border-color,box-shadow] hover:border-green-200 hover:shadow-[0_4px_12px_rgba(22,200,94,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 motion-reduce:transition-none"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e3f9eb] text-[#16c85e]">
                      <WhatsAppIcon className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-snug text-slate-800 sm:text-base">
                        {contact.name}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                        {contact.description}
                      </span>
                    </span>
                    <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-[#16c85e] motion-reduce:transition-none" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
