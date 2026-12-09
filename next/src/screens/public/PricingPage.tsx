'use client';
import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { CompactPriceList } from '../../components/pricing/CompactPriceList';
import { PricingQuoteModal } from '../../components/pricing/PricingQuoteModal';

export const PricingPage: React.FC = () => {
  // Modal quote dialog state
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [initialQuoteNote, setInitialQuoteNote] = useState<string | undefined>(undefined);
  const [triggerElement, setTriggerElement] = useState<HTMLElement | null>(null);

  const handleOpenQuote = (
    serviceName?: string,
    initialNote?: string,
    event?: React.MouseEvent<HTMLElement>
  ) => {
    setSelectedService(serviceName);
    setInitialQuoteNote(initialNote);
    if (event?.currentTarget) {
      setTriggerElement(event.currentTarget);
    } else {
      setTriggerElement(document.activeElement as HTMLElement | null);
    }
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteModalOpen(false);
  };

  return (
    <div className="bg-[#FAF8F4] text-[#253331] min-h-screen">
      {/* 1. Shared PageHeader with approved Title & Subtitle */}
      <PageHeader
        title="Pricing"
        subtitle="Prices are shown in EUR and exclude IVA, which is added at the applicable rate on the invoice."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* =========================================================================
            2. MAIN CONTENT: SERVICE GROUPS
           ========================================================================= */}
        <main className="py-8 sm:py-12">
          <CompactPriceList onOpenQuote={handleOpenQuote} />
        </main>
      </div>

      {/* Quote request modal dialog */}
      <PricingQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuote}
        preselectedService={selectedService}
        initialNotes={initialQuoteNote}
        triggerElement={triggerElement}
      />
    </div>
  );
};
