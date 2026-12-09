import {
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  updateDoc,
  writeBatch,
  Unsubscribe,
} from 'firebase/firestore';
import { db, auth } from './firebase';
import {
  ClientProject,
  Order,
  ClientQuote,
  ClientStyleGuide,
  ClientMember,
  ClientInvoice,
  ServiceItem,
  ConfiguredPackage,
  Inquiry,
  InquiryMessage,
  InquiryStatus,
} from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): FirestoreErrorInfo {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.warn('[Firestore Error Context]', JSON.stringify(errInfo));
  return errInfo;
}

export const COL_PROJECTS = 'projects';
export const COL_ORDERS = 'orders';
export const COL_QUOTES = 'quotes';
export const COL_STYLE_GUIDES = 'styleGuides';
export const COL_MEMBERS = 'members';
export const COL_INVOICES = 'invoices';
export const COL_SERVICES = 'services';
export const COL_PACKAGES = 'packages';
export const COL_INQUIRIES = 'inquiries';

/**
 * Deeply sanitizes an object before writing to Firestore.
 * Strips `undefined` values because Firestore throws errors when encountering undefined.
 */
export function sanitizeForFirestore<T>(data: T): T {
  if (data === null || data === undefined) {
    return null as unknown as T;
  }
  if (Array.isArray(data)) {
    return data.map((item) => sanitizeForFirestore(item)) as unknown as T;
  }
  if (typeof data === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) {
        result[key] = sanitizeForFirestore(value);
      }
    }
    return result as unknown as T;
  }
  return data;
}

/**
 * Seeds initial collections if database is currently unpopulated.
 * Ensures all devices start with consistent baseline data.
 */
export async function seedInitialDataIfEmpty(initial: {
  projects: ClientProject[];
  orders: Order[];
  quotes: ClientQuote[];
  styleGuide: ClientStyleGuide;
  members: ClientMember[];
  invoices: ClientInvoice[];
  services: ServiceItem[];
}): Promise<boolean> {
  try {
    const projectsSnap = await getDocs(collection(db, COL_PROJECTS));
    if (!projectsSnap.empty) {
      return false; // Database already seeded
    }

    const batch = writeBatch(db);

    // Seed Projects
    for (const p of initial.projects) {
      const ref = doc(db, COL_PROJECTS, p.id);
      batch.set(ref, sanitizeForFirestore(p));
    }

    // Seed Orders
    for (const o of initial.orders) {
      const ref = doc(db, COL_ORDERS, o.id);
      batch.set(ref, sanitizeForFirestore(o));
    }

    // Seed Quotes
    for (const q of initial.quotes) {
      const ref = doc(db, COL_QUOTES, q.id);
      batch.set(ref, sanitizeForFirestore(q));
    }

    // Seed Style Guide
    const sgRef = doc(db, COL_STYLE_GUIDES, initial.styleGuide.id || 'sg-default');
    batch.set(sgRef, sanitizeForFirestore(initial.styleGuide));

    // Seed Members
    for (const m of initial.members) {
      const ref = doc(db, COL_MEMBERS, m.id);
      batch.set(ref, sanitizeForFirestore(m));
    }

    // Seed Invoices
    for (const inv of initial.invoices) {
      const ref = doc(db, COL_INVOICES, inv.id);
      batch.set(ref, sanitizeForFirestore(inv));
    }

    // Seed Services
    for (const s of initial.services) {
      const ref = doc(db, COL_SERVICES, s.id);
      batch.set(ref, sanitizeForFirestore(s));
    }

    await batch.commit();
    return true;
  } catch (err) {
    console.warn('[Firestore] Error while checking or seeding database:', err);
    return false;
  }
}

// ----------------------------------------------------
// Real-time Subscriptions
// ----------------------------------------------------

export function subscribeProjects(
  onData: (items: ClientProject[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_PROJECTS),
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => d.data() as ClientProject);
        onData(items);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_PROJECTS);
      onError?.(err);
    }
  );
}

export function subscribeOrders(
  onData: (items: Order[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_ORDERS),
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => d.data() as Order);
        // Sort newest first by creation timestamp
        items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        onData(items);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_ORDERS);
      onError?.(err);
    }
  );
}

export function subscribeQuotes(
  onData: (items: ClientQuote[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_QUOTES),
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => d.data() as ClientQuote);
        onData(items);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_QUOTES);
      onError?.(err);
    }
  );
}

export function subscribeStyleGuide(
  onData: (guide: ClientStyleGuide) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, COL_STYLE_GUIDES, 'sg-default'),
    (snapshot) => {
      if (snapshot.exists()) {
        onData(snapshot.data() as ClientStyleGuide);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, `${COL_STYLE_GUIDES}/sg-default`);
      onError?.(err);
    }
  );
}

export function subscribeMembers(
  onData: (items: ClientMember[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_MEMBERS),
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => d.data() as ClientMember);
        onData(items);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_MEMBERS);
      onError?.(err);
    }
  );
}

export function subscribeInvoices(
  onData: (items: ClientInvoice[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_INVOICES),
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => d.data() as ClientInvoice);
        onData(items);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_INVOICES);
      onError?.(err);
    }
  );
}

export function subscribeServices(
  onData: (items: ServiceItem[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_SERVICES),
    (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map((d) => d.data() as ServiceItem);
        onData(items);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_SERVICES);
      onError?.(err);
    }
  );
}

export function subscribePackage(
  onData: (pkg: ConfiguredPackage | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, COL_PACKAGES, 'current_package'),
    (snapshot) => {
      if (snapshot.exists()) {
        onData(snapshot.data() as ConfiguredPackage);
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, `${COL_PACKAGES}/current_package`);
      onError?.(err);
    }
  );
}

// ----------------------------------------------------
// Mutations & Writes
// ----------------------------------------------------

export async function saveProjectToCloud(project: ClientProject): Promise<void> {
  try {
    const ref = doc(db, COL_PROJECTS, project.id);
    await setDoc(ref, sanitizeForFirestore(project), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_PROJECTS}/${project.id}`);
    throw err;
  }
}

export async function saveOrderToCloud(order: Order): Promise<void> {
  try {
    const ref = doc(db, COL_ORDERS, order.id);
    await setDoc(ref, sanitizeForFirestore(order), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_ORDERS}/${order.id}`);
    throw err;
  }
}

export async function updateOrderInCloud(orderId: string, updates: Partial<Order>): Promise<void> {
  try {
    const ref = doc(db, COL_ORDERS, orderId);
    await updateDoc(ref, sanitizeForFirestore(updates));
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${COL_ORDERS}/${orderId}`);
    throw err;
  }
}

export async function updateQuoteStatusInCloud(
  quoteId: string,
  status: ClientQuote['status']
): Promise<void> {
  try {
    const ref = doc(db, COL_QUOTES, quoteId);
    await updateDoc(ref, { status });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${COL_QUOTES}/${quoteId}`);
    throw err;
  }
}

export async function saveStyleGuideToCloud(guide: ClientStyleGuide): Promise<void> {
  try {
    const ref = doc(db, COL_STYLE_GUIDES, guide.id || 'sg-default');
    await setDoc(ref, sanitizeForFirestore(guide), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_STYLE_GUIDES}/${guide.id || 'sg-default'}`);
    throw err;
  }
}

export async function saveMemberToCloud(member: ClientMember): Promise<void> {
  try {
    const ref = doc(db, COL_MEMBERS, member.id);
    await setDoc(ref, sanitizeForFirestore(member), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_MEMBERS}/${member.id}`);
    throw err;
  }
}

export async function updateMemberInCloud(
  memberId: string,
  updates: Partial<ClientMember>
): Promise<void> {
  try {
    const ref = doc(db, COL_MEMBERS, memberId);
    await updateDoc(ref, sanitizeForFirestore(updates));
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${COL_MEMBERS}/${memberId}`);
    throw err;
  }
}

export async function saveServiceToCloud(service: ServiceItem): Promise<void> {
  try {
    const ref = doc(db, COL_SERVICES, service.id);
    await setDoc(ref, sanitizeForFirestore(service), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_SERVICES}/${service.id}`);
    throw err;
  }
}

export async function savePackageToCloud(pkg: ConfiguredPackage): Promise<void> {
  try {
    const ref = doc(db, COL_PACKAGES, 'current_package');
    await setDoc(ref, sanitizeForFirestore(pkg), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_PACKAGES}/current_package`);
    throw err;
  }
}

export function subscribeInquiries(
  onData: (items: Inquiry[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, COL_INQUIRIES),
    (snapshot) => {
      const items = snapshot.docs.map((d) => d.data() as Inquiry);
      items.sort((a, b) =>
        (b.lastActivityAt || b.createdAt || '').localeCompare(a.lastActivityAt || a.createdAt || '')
      );
      onData(items);
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, COL_INQUIRIES);
      onError?.(err);
    }
  );
}

export async function saveInquiryToCloud(inquiry: Inquiry): Promise<void> {
  try {
    const ref = doc(db, COL_INQUIRIES, inquiry.id);
    await setDoc(ref, sanitizeForFirestore(inquiry), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${COL_INQUIRIES}/${inquiry.id}`);
    throw err;
  }
}

export async function updateInquiryInCloud(
  inquiryId: string,
  updates: Partial<Inquiry>
): Promise<void> {
  try {
    const ref = doc(db, COL_INQUIRIES, inquiryId);
    await updateDoc(ref, sanitizeForFirestore(updates));
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${COL_INQUIRIES}/${inquiryId}`);
    throw err;
  }
}
