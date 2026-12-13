'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../../components/ui/Tr';
import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Home,
  Building2,
  Layers,
  Compass,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  HelpCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { useOrderCart } from '../../context/OrderCartContext';
import { useMockStore } from '../../data/mockStore';
import { StandardInteriorConfigurator } from '../../components/order/StandardInteriorConfigurator';
import { CustomStylingConfigurator } from '../../components/order/CustomStylingConfigurator';
import { AiInteriorConfigurator } from '../../components/order/AiInteriorConfigurator';
import { ExteriorConfigurator } from '../../components/order/ExteriorConfigurator';
import { FloorPlanConfigurator } from '../../components/order/FloorPlanConfigurator';
import { OtherServicesConfigurator } from '../../components/order/OtherServicesConfigurator';
import { OrderCartSidebar } from '../../components/order/OrderCartSidebar';
import { OrderCheckoutStep } from '../../components/order/OrderCheckoutStep';
import { OrderConfirmationStep } from '../../components/order/OrderConfirmationStep';
import { OrderItem } from '../../config/orderConfig';

type ProductTabKey =
  | '3d-interior-render'
  | '3d-interior-custom-styling'
  | 'ai-interior-visual'
  | 'exterior'
  | 'furnished-3d-floor-plan'
  | 'other-services';

export const OrderPage: React.FC = () => {
  const { tr } = useLanguage();
  const { setCurrentRoute } = useMockStore();
  const {
    items,
    addItem,
    updateItem,
    editingItemId,
    setEditingItemId,
    lastPlacedOrder,
    clearLastPlacedOrder,
    totalItemCount,
    estimatedTotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
  } = useOrderCart();

  const [activeStep, setActiveStep] = useState<'configure' | 'checkout' | 'confirmation'>(() => {
    return lastPlacedOrder ? 'confirmation' : 'configure';
  });

  const [activeTab, setActiveTab] = useState<ProductTabKey>('3d-interior-render');

  // If user is editing an existing item from the cart, switch tab to its configurator
  useEffect(() => {
    if (editingItemId) {
      const target = items.find((i) => i.id === editingItemId);
      if (target) {
        if (target.productId === '3d-interior-render') {
          setActiveTab('3d-interior-render');
        } else if (target.productId === '3d-interior-custom-styling') {
          setActiveTab('3d-interior-custom-styling');
        } else if (target.productId === 'ai-interior-visual') {
          setActiveTab('ai-interior-visual');
        } else if (target.category === 'exterior') {
          setActiveTab('exterior');
        } else if (target.productId === 'furnished-3d-floor-plan') {
          setActiveTab('furnished-3d-floor-plan');
        } else {
          setActiveTab('other-services');
        }
        setActiveStep('configure');
      }
    }
  }, [editingItemId, items]);

  const editingItem = editingItemId ? items.find((i) => i.id === editingItemId) : null;

  const handleAddToCart = (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => {
    if (editingItemId) {
      addItem({ ...itemData, id: editingItemId });
    } else {
      addItem(itemData);
    }
  };

  const tabs = [
    {
      id: '3d-interior-render' as ProductTabKey,
      label: '3D Interior Render',
      badge: '€44.95',
      category: 'interior',
    },
    {
      id: '3d-interior-custom-styling' as ProductTabKey,
      label: 'Custom Styling',
      badge: '€75',
      category: 'interior',
    },
    {
      id: 'ai-interior-visual' as ProductTabKey,
      label: 'AI Interior Visual',
      badge: '€9.95',
      category: 'interior',
    },
    {
      id: 'exterior' as ProductTabKey,
      label: '3D Exterior Render',
      badge: 'From €55',
      category: 'exterior',
    },
    {
      id: 'furnished-3d-floor-plan' as ProductTabKey,
      label: 'Furnished 3D Floor Plan',
      badge: '€60',
      category: 'floorplans',
    },
    {
      id: 'other-services' as ProductTabKey,
      label: '360° & Other Services',
      badge: 'Panoramas & Video',
      category: 'additional',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24 font-sans selection:bg-[#253331] selection:text-white">
      {/* 1. Official Page Header following Portfolio typography and spacing */}
      <PageHeader
        title={tr("Build Your Order")}
        subtitle="Select your services, customise your visuals and send your project details — all in one place."
        backgroundImage="/assets/landing-hero-cover.jpg"
        markets="ESTIMATED INSTANT PRICING &bull; EU COMPLIANT"
        compact
      />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Step Progress Bar */}
        <div className="mb-8 flex items-center justify-between max-w-2xl mx-auto px-2">
          <button
            type="button"
            onClick={() => {
              if (activeStep !== 'confirmation') setActiveStep('configure');
            }}
            className={`flex items-center gap-2 text-xs font-bold transition-colors cursor-pointer ${
              activeStep === 'configure'
                ? 'text-[#D96D47]'
                : 'text-stone-400 hover:text-stone-700'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                activeStep === 'configure'
                  ? 'bg-[#D96D47] text-white shadow-xs'
                  : 'bg-stone-200 text-stone-600'
              }`}
            >
              1
            </span>
            <span className="hidden sm:inline"><Tr>1. Configure Visuals</Tr></span>
          </button>

          <div className={`flex-1 mx-3 h-0.5 ${activeStep === 'configure' ? 'bg-stone-200' : 'bg-[#D96D47]'}`} />

          <button
            type="button"
            disabled={items.length === 0 || activeStep === 'confirmation'}
            onClick={() => {
              if (items.length > 0 && activeStep !== 'confirmation') {
                setActiveStep('checkout');
              }
            }}
            className={`flex items-center gap-2 text-xs font-bold transition-colors cursor-pointer ${
              activeStep === 'checkout'
                ? 'text-[#D96D47]'
                : items.length > 0
                ? 'text-stone-500 hover:text-stone-800'
                : 'text-stone-400 cursor-not-allowed'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                activeStep === 'checkout'
                  ? 'bg-[#D96D47] text-white shadow-xs'
                  : 'bg-stone-200 text-stone-600'
              }`}
            >
              2
            </span>
            <span className="hidden sm:inline"><Tr>2. Project Details</Tr></span>
          </button>

          <div className={`flex-1 mx-3 h-0.5 ${activeStep === 'confirmation' ? 'bg-[#D96D47]' : 'bg-stone-200'}`} />

          <div
            className={`flex items-center gap-2 text-xs font-bold ${
              activeStep === 'confirmation' ? 'text-emerald-700' : 'text-stone-400'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                activeStep === 'confirmation'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-stone-200 text-stone-500'
              }`}
            >
              3
            </span>
            <span className="hidden sm:inline"><Tr>3. Confirmation</Tr></span>
          </div>
        </div>

        {/* STEP 1: Main Ordering Interface (Two-column layout on Desktop) */}
        {activeStep === 'configure' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Product Selection & Configurator (8 Cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Product Category Selector Tabs */}
              <div className="bg-white p-2 sm:p-2.5 rounded-2xl border border-stone-200 shadow-2xs">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.id);
                          setEditingItemId(null);
                        }}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                          isActive
                            ? 'bg-[#253331] text-white shadow-xs'
                            : 'text-stone-600 hover:text-[#253331] hover:bg-stone-100'
                        }`}
                      >
                        <span><Tr>{tab.label}</Tr></span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                            isActive
                              ? 'bg-white/20 text-white font-medium'
                              : 'bg-stone-100 text-[#D96D47] font-semibold'
                          }`}
                        >
                          <Tr>{tab.badge}</Tr>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Configurator Container */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
                {activeTab === '3d-interior-render' && (
                  <StandardInteriorConfigurator
                    onAddToCart={handleAddToCart}
                    initialItem={editingItem}
                    onCancelEdit={() => setEditingItemId(null)}
                  />
                )}

                {activeTab === '3d-interior-custom-styling' && (
                  <CustomStylingConfigurator
                    onAddToCart={handleAddToCart}
                    initialItem={editingItem}
                    onCancelEdit={() => setEditingItemId(null)}
                  />
                )}

                {activeTab === 'ai-interior-visual' && (
                  <AiInteriorConfigurator
                    onAddToCart={handleAddToCart}
                    initialItem={editingItem}
                    onCancelEdit={() => setEditingItemId(null)}
                  />
                )}

                {activeTab === 'exterior' && (
                  <ExteriorConfigurator
                    onAddToCart={handleAddToCart}
                    initialItem={editingItem}
                    onCancelEdit={() => setEditingItemId(null)}
                  />
                )}

                {activeTab === 'furnished-3d-floor-plan' && (
                  <FloorPlanConfigurator
                    onAddToCart={handleAddToCart}
                    initialItem={editingItem}
                    onCancelEdit={() => setEditingItemId(null)}
                  />
                )}

                {activeTab === 'other-services' && (
                  <OtherServicesConfigurator
                    onAddToCart={handleAddToCart}
                    initialItem={editingItem}
                    onCancelEdit={() => setEditingItemId(null)}
                  />
                )}
              </div>
            </div>

            {/* Right Column: Sticky "My Project" Order Summary (4 Cols) */}
            <div className="hidden lg:block lg:col-span-4 sticky top-24">
              <div className="bg-white rounded-3xl border border-stone-200 shadow-lg overflow-hidden max-h-[calc(100vh-7rem)] flex flex-col">
                <OrderCartSidebar
                  onProceedToCheckout={() => setActiveStep('checkout')}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Checkout Step (Contact, Project Info, Billing) */}
        {activeStep === 'checkout' && (
          <OrderCheckoutStep
            onBackToConfigurator={() => setActiveStep('configure')}
            onOrderCompleted={() => setActiveStep('confirmation')}
          />
        )}

        {/* STEP 3: Order Confirmation & Receipt */}
        {activeStep === 'confirmation' && lastPlacedOrder && (
          <OrderConfirmationStep
            order={lastPlacedOrder}
            onNewOrder={() => {
              clearLastPlacedOrder();
              setActiveStep('configure');
            }}
            onGoHome={() => {
              clearLastPlacedOrder();
              setCurrentRoute('/');
            }}
          />
        )}
      </div>

      {/* Mobile Sticky Order Bar & Modal Drawer */}
      {activeStep === 'configure' && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 p-3.5 px-4 shadow-xl">
          <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
            <button
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-10 h-10 rounded-full bg-[#253331] text-white flex items-center justify-center relative">
                <ShoppingBag className="w-4 h-4 text-[#D96D47]" />
                {totalItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D96D47] text-white text-[10px] font-bold flex items-center justify-center">
                    <Tr>{totalItemCount}</Tr>
                  </span>
                )}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400 block leading-tight">
                  <Tr>My Project</Tr>
                </span>
                <span className="font-['Josefin_Sans',sans-serif] text-base font-bold text-[#253331]">
                  €{estimatedTotal.toFixed(2)}
                </span>
              </div>
            </button>

            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => setActiveStep('checkout')}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                items.length > 0
                  ? 'bg-[#D96D47] text-white shadow-sm'
                  : 'bg-stone-200 text-stone-400'
              }`}
            >
              <span><Tr>Review &amp; Details</Tr></span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Modal */}
      {isCartDrawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end"
          onClick={() => setIsCartDrawerOpen(false)}
        >
          <div
            className="bg-white rounded-t-3xl max-h-[85vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-250 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <OrderCartSidebar
              isMobileDrawer={true}
              onCloseMobileDrawer={() => setIsCartDrawerOpen(false)}
              onProceedToCheckout={() => {
                setIsCartDrawerOpen(false);
                setActiveStep('checkout');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
