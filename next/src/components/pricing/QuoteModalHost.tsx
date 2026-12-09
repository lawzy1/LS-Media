'use client';
import { useMockStore } from '../../data/mockStore';
import { PricingQuoteModal } from './PricingQuoteModal';

export function QuoteModalHost() {
  const { isQuoteModalOpen, closeQuoteModal, quoteModalService, quoteModalNote } = useMockStore();
  return (
    <PricingQuoteModal
      isOpen={isQuoteModalOpen}
      onClose={closeQuoteModal}
      serviceName={quoteModalService}
      initialNote={quoteModalNote}
    />
  );
}
