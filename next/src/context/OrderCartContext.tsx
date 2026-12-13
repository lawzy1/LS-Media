'use client';
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  OrderItem,
  DELIVERY_CONFIG,
  ORDER_CATALOG_PRODUCTS,
} from '../config/orderConfig';

export type DeliveryOptionType = 'standard' | 'preferred_date' | 'urgent_36h';

export interface ProjectInformation {
  fullName: string;
  companyName?: string;
  email: string;
  phone?: string;
  projectName: string;
  propertyLocation: string;
  billingAddress: string;
  vatNumber?: string;
  projectDescription: string;
  cloudStorageLink: string;
  additionalNotes?: string;
}

export interface PlacedOrder {
  orderId: string;
  referenceCode: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  urgentSurcharge: number;
  estimatedTotal: number;
  hasUnquotedItems: boolean;
  totalRenderCount: number;
  deliveryPreference: DeliveryOptionType;
  preferredDate?: string;
  preferredTime?: string;
  urgentApprovedNotice?: string;
  projectInfo: ProjectInformation;
  status: 'submitted' | 'under_review' | 'confirmed';
}

interface OrderCartContextType {
  items: OrderItem[];
  addItem: (item: Omit<OrderItem, 'id' | 'itemSubtotal'> & { id?: string }) => void;
  updateItem: (id: string, updates: Partial<OrderItem>) => void;
  removeItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  clearCart: () => void;
  
  // Delivery State
  deliveryPreference: DeliveryOptionType;
  setDeliveryPreference: (pref: DeliveryOptionType) => void;
  preferredDate: string;
  setPreferredDate: (date: string) => void;
  preferredTime: string;
  setPreferredTime: (time: string) => void;
  
  // Computed Metrics
  totalItemCount: number;
  totalRenderCount: number;
  subtotal: number;
  urgentSurcharge: number;
  estimatedTotal: number;
  hasQuoteRequiredItems: boolean;
  isUrgentAutoApplicable: boolean;
  isUrgentSubjectToApproval: boolean;
  
  // Active Project Info
  projectInfo: ProjectInformation;
  updateProjectInfo: (updates: Partial<ProjectInformation>) => void;
  resetProjectInfo: () => void;
  
  // Order Finalization
  submitOrder: () => Promise<PlacedOrder>;
  lastPlacedOrder: PlacedOrder | null;
  clearLastPlacedOrder: () => void;
  
  // Drawer / UI State
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  
  // Active configurator target if editing existing item
  editingItemId: string | null;
  setEditingItemId: (id: string | null) => void;
}

const OrderCartContext = createContext<OrderCartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'ls_media_order_cart_v1';
const PROJECT_INFO_STORAGE_KEY = 'ls_media_order_project_info_v1';
const ORDERS_HISTORY_STORAGE_KEY = 'ls_media_orders_history_v1';

const INITIAL_PROJECT_INFO: ProjectInformation = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  projectName: '',
  propertyLocation: '',
  billingAddress: '',
  vatNumber: '',
  projectDescription: '',
  cloudStorageLink: '',
  additionalNotes: '',
};

export const OrderCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<OrderItem[]>([]);

  const [deliveryPreference, setDeliveryPreference] = useState<DeliveryOptionType>('standard');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [preferredTime, setPreferredTime] = useState<string>('10:00');

  const [projectInfo, setProjectInfo] = useState<ProjectInformation>(INITIAL_PROJECT_INFO);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<PlacedOrder | null>(null);

  // localStorage does not exist while Next prerenders on the server, and reading it in a useState
  // initializer made server and client markup differ. Load it after mount instead.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      const cart = localStorage.getItem(CART_STORAGE_KEY);
      if (cart) setItems(JSON.parse(cart));
    } catch (e) {
      console.warn('Failed to parse saved order cart:', e);
    }
    try {
      const info = localStorage.getItem(PROJECT_INFO_STORAGE_KEY);
      if (info) setProjectInfo({ ...INITIAL_PROJECT_INFO, ...JSON.parse(info) });
    } catch (e) {
      console.warn('Failed to parse saved project info:', e);
    }
    try {
      const last = localStorage.getItem('ls_media_last_placed_order');
      if (last) setLastPlacedOrder(JSON.parse(last));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  // Sync items to localStorage
  useEffect(() => {
    if (!hydrated) return; // do not overwrite the saved cart with the empty initial state
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Failed to save order cart:', e);
    }
  }, [items, hydrated]);

  // Sync project info to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(PROJECT_INFO_STORAGE_KEY, JSON.stringify(projectInfo));
    } catch (e) {
      console.warn('Failed to save project info:', e);
    }
  }, [projectInfo, hydrated]);

  // Helper to compute subtotal of an item
  const calculateItemSubtotal = (basePrice: number | null, qty: number): number | null => {
    if (basePrice === null) return null;
    return Math.round(basePrice * qty * 100) / 100;
  };

  const addItem = (newItemData: Omit<OrderItem, 'id' | 'itemSubtotal'> & { id?: string }) => {
    const id = newItemData.id || `item-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const itemSubtotal = calculateItemSubtotal(newItemData.basePrice, newItemData.quantity);
    
    const completeItem: OrderItem = {
      ...newItemData,
      id,
      itemSubtotal,
    };

    setItems((prev) => {
      // If we are replacing an edited item
      const existingIdx = prev.findIndex((i) => i.id === completeItem.id);
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = completeItem;
        return next;
      }
      return [...prev, completeItem];
    });

    setEditingItemId(null);
  };

  const updateItem = (id: string, updates: Partial<OrderItem>) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, ...updates };
        if (updates.quantity !== undefined || updates.basePrice !== undefined) {
          next.itemSubtotal = calculateItemSubtotal(next.basePrice, next.quantity);
        }
        return next;
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (editingItemId === id) {
      setEditingItemId(null);
    }
  };

  const duplicateItem = (id: string) => {
    const target = items.find((i) => i.id === id);
    if (!target) return;
    const duplicated: OrderItem = {
      ...target,
      id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      productName: `${target.productName} (Copy)`,
    };
    setItems((prev) => [...prev, duplicated]);
  };

  const clearCart = () => {
    setItems([]);
    setEditingItemId(null);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  const updateProjectInfo = (updates: Partial<ProjectInformation>) => {
    setProjectInfo((prev) => ({ ...prev, ...updates }));
  };

  const resetProjectInfo = () => {
    setProjectInfo(INITIAL_PROJECT_INFO);
  };

  // Metrics Calculations
  const totalItemCount = useMemo(() => {
    return items.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [items]);

  // Render images eligible for the 36-hour rush rule
  const totalRenderCount = useMemo(() => {
    return items
      .filter((i) => i.isRenderEligibleForRush)
      .reduce((acc, curr) => acc + curr.quantity, 0);
  }, [items]);

  // Fixed prices subtotal
  const subtotal = useMemo(() => {
    return items.reduce((acc, curr) => {
      if (curr.itemSubtotal !== null) {
        return acc + curr.itemSubtotal;
      }
      return acc;
    }, 0);
  }, [items]);

  const hasQuoteRequiredItems = useMemo(() => {
    return items.some((i) => i.basePrice === null);
  }, [items]);

  // Urgent Delivery Rule (Prompt Section 6)
  // For 1–5 eligible render images in total: +20% surcharge on eligible items
  // For 6 or more eligible renders: Request Urgent Delivery subject to studio approval (no auto charge)
  const isUrgentAutoApplicable = totalRenderCount >= 1 && totalRenderCount <= DELIVERY_CONFIG.urgentMaxAutoRenders;
  const isUrgentSubjectToApproval = totalRenderCount > DELIVERY_CONFIG.urgentMaxAutoRenders;

  const urgentSurcharge = useMemo(() => {
    if (deliveryPreference !== 'urgent_36h') return 0;
    if (!isUrgentAutoApplicable) return 0; // 6+ renders are subject to manual quote

    // Apply 20% surcharge to eligible render items only
    const eligibleSubtotal = items
      .filter((i) => i.isRenderEligibleForRush && i.itemSubtotal !== null)
      .reduce((acc, curr) => acc + (curr.itemSubtotal || 0), 0);

    return Math.round(eligibleSubtotal * DELIVERY_CONFIG.urgentSurchargeRate * 100) / 100;
  }, [deliveryPreference, isUrgentAutoApplicable, items]);

  const estimatedTotal = useMemo(() => {
    return Math.round((subtotal + urgentSurcharge) * 100) / 100;
  }, [subtotal, urgentSurcharge]);

  const submitOrder = async (): Promise<PlacedOrder> => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `LSM-2026-${randomDigits}`;
    const orderId = `ord-${Date.now()}`;

    let urgentNotice = undefined;
    if (deliveryPreference === 'urgent_36h') {
      if (isUrgentSubjectToApproval) {
        urgentNotice = `Urgent request for ${totalRenderCount} render visuals received. Subject to LS Media capacity review and custom rush fee approval.`;
      } else {
        urgentNotice = `Express 36h turnaround confirmed with +20% rush surcharge applied (€${urgentSurcharge.toFixed(2)}).`;
      }
    }

    const newOrder: PlacedOrder = {
      orderId,
      referenceCode,
      createdAt: new Date().toISOString(),
      items: [...items],
      subtotal,
      urgentSurcharge,
      estimatedTotal,
      hasUnquotedItems: hasQuoteRequiredItems,
      totalRenderCount,
      deliveryPreference,
      preferredDate: deliveryPreference !== 'standard' ? preferredDate : undefined,
      preferredTime: deliveryPreference !== 'standard' ? preferredTime : undefined,
      urgentApprovedNotice: urgentNotice,
      projectInfo: { ...projectInfo },
      status: 'submitted',
    };

    // Send to the studio first; keep the cart if it fails so the visitor can retry.
    const info = projectInfo;
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference: referenceCode,
        customer: { name: info.fullName, email: info.email, address: info.billingAddress },
        delivery: deliveryPreference === 'standard' ? 'standard' : `${deliveryPreference} ${preferredDate || ''} ${preferredTime || ''}`.trim(),
        notes: [
          `Project: ${info.projectName}`,
          `Location: ${info.propertyLocation}`,
          info.companyName && `Company: ${info.companyName}`,
          info.phone && `Phone: ${info.phone}`,
          info.vatNumber && `VAT: ${info.vatNumber}`,
          `Description: ${info.projectDescription}`,
          `Files: ${info.cloudStorageLink}`,
          info.additionalNotes && `Additional: ${info.additionalNotes}`,
          `Estimated total: €${estimatedTotal.toFixed(2)}${hasQuoteRequiredItems ? ' (some items need a quote)' : ''}`,
          urgentNotice,
        ].filter(Boolean).join('\n'),
        items: items.map((i) => ({
          id: i.productId,
          qty: i.quantity,
          label: i.productName,
          subtotal: i.itemSubtotal,
          details: JSON.stringify(i.specifications),
        })),
      }),
    });
    const result = await res.json().catch(() => ({ success: false, error: 'ORDER_FAILED' }));
    if (!result.success) throw new Error(result.error || 'ORDER_FAILED');

    // Save to history in localStorage
    try {
      const existingHistory: PlacedOrder[] = JSON.parse(
        localStorage.getItem(ORDERS_HISTORY_STORAGE_KEY) || '[]'
      );
      localStorage.setItem(ORDERS_HISTORY_STORAGE_KEY, JSON.stringify([newOrder, ...existingHistory]));
      localStorage.setItem('ls_media_last_placed_order', JSON.stringify(newOrder));
    } catch (e) {
      console.warn('Failed to save order to history:', e);
    }

    setLastPlacedOrder(newOrder);
    clearCart();
    return newOrder;
  };

  const clearLastPlacedOrder = () => {
    setLastPlacedOrder(null);
    localStorage.removeItem('ls_media_last_placed_order');
  };

  return (
    <OrderCartContext.Provider
      value={{
        items,
        addItem,
        updateItem,
        removeItem,
        duplicateItem,
        clearCart,
        deliveryPreference,
        setDeliveryPreference,
        preferredDate,
        setPreferredDate,
        preferredTime,
        setPreferredTime,
        totalItemCount,
        totalRenderCount,
        subtotal,
        urgentSurcharge,
        estimatedTotal,
        hasQuoteRequiredItems,
        isUrgentAutoApplicable,
        isUrgentSubjectToApproval,
        projectInfo,
        updateProjectInfo,
        resetProjectInfo,
        submitOrder,
        lastPlacedOrder,
        clearLastPlacedOrder,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        editingItemId,
        setEditingItemId,
      }}
    >
      {children}
    </OrderCartContext.Provider>
  );
};

export const useOrderCart = () => {
  const context = useContext(OrderCartContext);
  if (!context) {
    throw new Error('useOrderCart must be used within an OrderCartProvider');
  }
  return context;
};
