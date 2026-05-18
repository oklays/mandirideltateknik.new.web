"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface ServiceFaqAccordionProps {
  faqs: FAQItem[];
}

export function ServiceFaqAccordion({ faqs }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-bms-primary mb-6">
        Pertanyaan Umum (FAQ)
      </h3>
      <div className="flex flex-col gap-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`border rounded-xl overflow-hidden transition-colors duration-300 ${isOpen ? 'border-primary bg-white' : 'border-bms-divider bg-slate-50'}`}
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                aria-expanded={isOpen}
              >
                <span className={`font-semibold text-sm leading-tight transition-colors ${isOpen ? 'text-primary' : 'text-bms-primary'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'text-primary -rotate-180' : 'text-bms-secondary rotate-0'}`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-5 pt-0 text-sm leading-relaxed text-bms-secondary">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
