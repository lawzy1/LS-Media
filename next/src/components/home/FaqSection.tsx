'use client';
import { Tr } from '../ui/Tr';
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How long does it take to deliver 3D renderings?',
    answer:
      'Standard interior, exterior and 3D cutaway renderings are delivered within 3 working days once we have the complete brief and required files. Larger or more complex projects may take longer. We confirm the delivery schedule before production starts.',
  },
  {
    id: 'faq-2',
    question: 'Are revisions included?',
    answer:
      'Corrections to mistakes on our part are free of charge. One round of other adjustments is included. Further revision rounds may be charged at 50–75% of the original rendering price, depending on the scope of the changes. Any additional cost is confirmed before we proceed. Standard interior renderings do not include unlimited design changes; extensive restyling is quoted as a custom interior rendering.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer custom interior renderings?',
    answer:
      'Yes. We can tailor the furniture, materials and styling to your brief. Send us your plans, mood boards, colour references and any specific product details. Custom interior renderings are typically around €75 per image, with the final price depending on the project requirements.',
  },
  {
    id: 'faq-4',
    question: 'Do you create architectural animation videos?',
    answer:
      'Yes. We create interior walkthroughs, exterior flythroughs and combined architectural videos. Editing, music, pacing and optional branded intros or outros can be included in the agreed scope.',
  },
  {
    id: 'faq-5',
    question: 'Do you offer project packages or volume discounts?',
    answer:
      'Yes. We can prepare a tailored quote for larger projects, recurring orders or packages combining several services. Pricing depends on the number of visuals, shared project assets and production requirements.',
  },
  {
    id: 'faq-6',
    question: 'Can I combine an architectural video with still renders?',
    answer:
      'Yes. Our Interior Walkthrough Package includes up to 12 interior still renders of the agreed spaces. For other video packages, we can quote matching still images as part of a combined offer. The number of images and any additional cost are confirmed in your quote.',
  },
  {
    id: 'faq-7',
    question: 'How long does an architectural animation video take?',
    answer:
      'A typical architectural animation takes around one week to produce once the brief, required files and scope are confirmed. Larger projects or additional revisions may take longer. We agree on the schedule before production starts.',
  },
];

export const FaqSection: React.FC = () => {
  // Single-open accordion state: only one question open at a time, default all closed
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="scroll-mt-28 py-20 sm:py-28 bg-[#FAF8F4] border-t border-[#E4DED5]">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[12px] font-semibold uppercase tracking-wider text-[#3E6665] block mb-2">
            <Tr>Got questions?</Tr>
          </span>
          <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.15]">
            <Tr>Frequently asked questions</Tr>
          </h2>
          <p className="mt-3 text-[16px] sm:text-[17px] text-[#5E6461] max-w-xl mx-auto font-normal leading-[1.6]">
            <Tr>Everything you need to know about our visual production, turnarounds, pricing, and revision workflows.</Tr>
          </p>
        </div>

        {/* Accordion List on Light Card */}
        <div className="bg-[#F2EDE5]/50 sm:bg-white/80 rounded-[12px] border border-[#E4DED5] divide-y divide-[#E4DED5] overflow-hidden shadow-2xs">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const headingId = `faq-heading-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="transition-colors hover:bg-white/90">
                <h3>
                  <button
                    type="button"
                    id={headingId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="w-full py-5 sm:py-6 px-6 sm:px-8 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6665] focus-visible:ring-inset"
                  >
                    <span className="text-[16px] sm:text-[17.5px] font-semibold text-[#253331] leading-[1.4] pr-2">
                      <Tr>{item.question}</Tr>
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full border border-[#E4DED5] flex items-center justify-center transition-transform duration-200 ${
                        isOpen ? 'bg-[#3E6665] text-white border-[#3E6665]' : 'bg-white text-[#253331]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headingId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 sm:px-8 pb-6 pt-1 text-[#5E6461] text-[15px] sm:text-[16px] leading-[1.7] border-t border-[#E4DED5]/40 mt-1">
                      <p><Tr>{item.answer}</Tr></p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
