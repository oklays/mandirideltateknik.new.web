"use client";

import { useState } from "react";
import Link from "next/link";
import * as gtag from "../lib/gtag";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

const CloseIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Popover */}
      <div
        className={`transform transition-all duration-300 origin-bottom-right ${isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
          } mb-2 w-[320px] overflow-hidden rounded-t-xl rounded-bl-xl bg-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-gray-100`}
      >
        {/* Header */}
        <div className="bg-[#25D366] p-5 flex items-center gap-4 text-white">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center">
            <WhatsAppIcon className="h-10 w-10" />
          </div>
          <div>
            <h3 className="font-bold text-[15px]">Ada Yang Bisa Dibantu?</h3>
            <p className="text-xs text-white/90 mt-1">Silahkan Hubungi Tim Ahli Kami !</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 bg-gray-50/50">
          <p className="text-[11px] text-gray-500 mb-4">Tim Kami Akan Segera Membantu Kebutuhanmu</p>

          <div className="space-y-3">
            <Link
              id="whatsapp-se-1"
              href="https://wa.me/6289652480933"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("Technical Support", "6289652480933")}
              className="flex items-center gap-4 rounded-lg bg-white p-3 shadow-sm border-l-2 border-l-[#25D366] hover:shadow-md transition-all group border-y border-y-transparent border-r border-r-transparent hover:border-y-gray-100 hover:border-r-gray-100"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#25D366] transition-colors">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div className="flex-grow">
                <p className="text-[13px] font-bold text-gray-700">Sales Engineering</p>
                <p className="text-[11px] text-gray-400 mt-0.5">Sales Engineering</p>
              </div>
              <div className="text-[#25D366] mr-1">
                <WhatsAppIcon className="h-5 w-5" />
              </div>
            </Link>

            <Link
              id="whatsapp-se-2"
              href="https://wa.me/6285811111856"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("Sales Engineering", "6285811111856")}
              className="flex items-center gap-4 rounded-lg bg-white p-3 shadow-sm border-l-2 border-l-[#25D366] hover:shadow-md transition-all group border-y border-y-transparent border-r border-r-transparent hover:border-y-gray-100 hover:border-r-gray-100"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-[#25D366] transition-colors">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div className="flex-grow">
                <p className="text-[13px] font-bold text-gray-700">Technical Support</p>
                <p className="text-[11px] text-gray-400 mt-0.5">Technical Support</p>
              </div>
              <div className="text-[#25D366] mr-1">
                <WhatsAppIcon className="h-5 w-5" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Button Area */}
      <div className="flex items-center gap-4">
        <div
          className={`hidden sm:block rounded-lg bg-white px-4 py-2.5 shadow-lg border border-gray-100 text-xs font-bold text-gray-700 transition-all duration-300 ${isOpen ? "opacity-0 translate-x-4 pointer-events-none" : "opacity-100 translate-x-0"
            }`}
        >
          Butuh bantuan? Chat kami!
        </div>

        {/* Floating Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_12px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform duration-300 z-50 relative focus:outline-none"
          aria-label="Toggle WhatsApp Menu"
        >
          <div className={`absolute transition-all duration-300 ease-in-out ${isOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}>
            <WhatsAppIcon className="h-7 w-7" />
          </div>
          <div className={`absolute transition-all duration-300 ease-in-out ${isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}>
            <CloseIcon className="h-6 w-6" />
          </div>
        </button>
      </div>
    </div>
  );
}

