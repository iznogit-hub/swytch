'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';

export interface ProductBrandConfig {
  id: string; // slug, e.g. 'shiningtarot'
  name: string;
  category: 'tarot' | 'ecommerce' | 'course' | 'saas' | 'service' | string;
  url: string;
  domain: string;
  ig_username: string; // e.g. '@st33ngy_n33ga'
  fb_page_name: string;
  fb_page_id: string;
  fb_page_url: string;
  fb_group_name: string;
  fb_group_id: string;
  fb_group_url: string;
  whatsapp_phone: string;
  whatsapp_group_link: string;
  whatsapp_qr_prefilled: string;
  catalog_id: string;
  upi_id: string;
  upi_email?: string;
  write_about: string; // Product knowledge for AI training
  is_active: boolean;
  is_primary_active: boolean;
  created_by: string;
  created_at: string;
  isLive: boolean;
}

export type BrandConfig = ProductBrandConfig;

export const DEFAULT_SHINING_TAROT: ProductBrandConfig = {
  id: 'shiningtarot',
  name: 'Shining Tarot',
  category: 'tarot',
  url: 'https://shiningtarot.com',
  domain: 'shiningtarot.com',
  ig_username: '@st33ngy_n33ga',
  fb_page_name: 'Amber Kumar (turbo.meth)',
  fb_page_id: 'turbo.meth',
  fb_page_url: 'https://www.facebook.com/turbo.meth',
  fb_group_name: 'Shining Tarot VIP Circle',
  fb_group_id: '109283746',
  fb_group_url: 'https://facebook.com/groups/shiningtarotvip',
  whatsapp_phone: '+91 93688 12047',
  whatsapp_group_link: 'https://chat.whatsapp.com/invite/shiningtarotvip',
  whatsapp_qr_prefilled: 'Jai Shri Ram Panchang PDF',
  catalog_id: 'cat_shining_tarot_live',
  upi_id: 'iznoatwork@okicici',
  upi_email: 'iznoatwork@gmail.com',
  write_about:
    "Shining Tarot is India's premier Vedic astrology, panchang guidance, and luxury tarot portal. We provide authentic gold-embossed 78-card Tarot Decks, instant personalized Daily Panchang Kundli PDFs, nakshatra planetary transit remedies, and certified spiritual consultations. Brand tone is deeply respectful, insightful, authentic, and auspicious.",
  is_active: true,
  is_primary_active: true,
  created_by: 'iznoatwork@gmail.com',
  created_at: '2026-09-04T10:00:00.000Z',
  isLive: true,
};

let cachedProducts: ProductBrandConfig[] = [DEFAULT_SHINING_TAROT];
let activeProductId = 'shiningtarot';
const listeners = new Set<(products: ProductBrandConfig[], active: ProductBrandConfig) => void>();

function notifyListeners() {
  const active = getActiveProduct();
  listeners.forEach((listener) => listener([...cachedProducts], active));
}

export function getActiveProduct(): ProductBrandConfig {
  const found = cachedProducts.find((p) => p.is_primary_active && p.is_active);
  if (found) return found;
  const activeFallback = cachedProducts.find((p) => p.is_active);
  if (activeFallback) return activeFallback;
  return cachedProducts[0] || DEFAULT_SHINING_TAROT;
}

export function getProductPromptContext(product?: ProductBrandConfig): string {
  const p = product || getActiveProduct();
  return `=== ACTIVE PRODUCT CONTEXT: ${p.name.toUpperCase()} ===
Product/Brand Name: ${p.name}
Category/Niche: ${p.category}
Official Website: ${p.url} (Domain: ${p.domain})
Instagram Handle: ${p.ig_username}
Facebook Page: ${p.fb_page_name || p.name} (Page ID: ${p.fb_page_id || 'shiningtarot'})
Facebook Page URL: ${p.fb_page_url}
Facebook Community Group: ${p.fb_group_name || 'VIP Group'} (URL: ${p.fb_group_url || 'N/A'})
WhatsApp Business Phone: ${p.whatsapp_phone}
WhatsApp Group Link: ${p.whatsapp_group_link}
WhatsApp Default Keyword: "${p.whatsapp_qr_prefilled}"
Meta Catalog ID: ${p.catalog_id || 'Connected Meta Catalog'}
UPI VPA for Instant Payments: ${p.upi_id}

PRODUCT KNOWLEDGE & BRAND GUIDELINES:
${p.write_about || 'High-growth product offering with direct Meta commerce & WhatsApp conversion funnels.'}

STRICT AI INSTRUCTION:
You are the dedicated AI marketing and customer conversion engine for "${p.name}". Every caption, DM reply, hashtag stack, and strategy suggestion you output MUST be 100% relevant to ${p.name} and its category (${p.category}). Always use the official website (${p.url}), social handles (${p.ig_username}), and WhatsApp group link (${p.whatsapp_group_link}) in responses. Never recommend or mention competing products.
=== END PRODUCT CONTEXT ===`;
}

// Firestore subscription
let unsubscribeSnapshot: (() => void) | null = null;

export function initProductConfigsSubscription() {
  if (typeof window === 'undefined' || unsubscribeSnapshot) return;

  try {
    const colRef = collection(db, 'brand_configs');
    unsubscribeSnapshot = onSnapshot(
      colRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const list: ProductBrandConfig[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data() as ProductBrandConfig;
            list.push({
              ...data,
              id: docSnap.id,
            });
          });
          cachedProducts = list;
        } else {
          cachedProducts = [DEFAULT_SHINING_TAROT];
        }
        notifyListeners();
      },
      (error) => {
        console.warn('[ProductConfigs] onSnapshot notice:', error.message);
        notifyListeners();
      }
    );
  } catch (err: any) {
    console.warn('[ProductConfigs] Init notice:', err.message);
  }
}

if (typeof window !== 'undefined') {
  initProductConfigsSubscription();
}

export function subscribeProductConfigs(
  callback: (products: ProductBrandConfig[], active: ProductBrandConfig) => void
): () => void {
  listeners.add(callback);
  callback([...cachedProducts], getActiveProduct());
  return () => {
    listeners.delete(callback);
  };
}

export async function saveProductConfig(
  config: Partial<ProductBrandConfig> & { id: string; name: string }
): Promise<void> {
  const slug = config.id.toLowerCase().trim().replace(/[^a-z0-9_-]/g, '-');
  const isPrimary = Boolean(config.is_primary_active);

  // If this product is set to primary active, unset others
  if (isPrimary) {
    cachedProducts.forEach((p) => {
      p.is_primary_active = p.id === slug;
    });
  }

  const payload: ProductBrandConfig = {
    id: slug,
    name: config.name,
    category: config.category || 'tarot',
    url: config.url || `https://${slug}.com`,
    domain: config.domain || `${slug}.com`,
    ig_username: config.ig_username || '@st33ngy_n33ga',
    fb_page_name: config.fb_page_name || `${config.name} Official`,
    fb_page_id: config.fb_page_id || slug,
    fb_page_url: config.fb_page_url || `https://facebook.com/${slug}`,
    fb_group_name: config.fb_group_name || `${config.name} Community`,
    fb_group_id: config.fb_group_id || '',
    fb_group_url: config.fb_group_url || '',
    whatsapp_phone: config.whatsapp_phone || '+91 93688 12047',
    whatsapp_group_link: config.whatsapp_group_link || '',
    whatsapp_qr_prefilled: config.whatsapp_qr_prefilled || `Inquiry for ${config.name}`,
    catalog_id: config.catalog_id || '',
    upi_id: config.upi_id || 'iznoatwork@okicici',
    upi_email: config.upi_email || 'iznoatwork@gmail.com',
    write_about: config.write_about || '',
    is_active: config.is_active ?? true,
    is_primary_active: isPrimary,
    created_by: config.created_by || 'iznoatwork@gmail.com',
    created_at: config.created_at || new Date().toISOString(),
    isLive: config.isLive ?? true,
  };

  const existingIdx = cachedProducts.findIndex((p) => p.id === slug);
  if (existingIdx >= 0) {
    cachedProducts[existingIdx] = payload;
  } else {
    cachedProducts.unshift(payload);
  }
  notifyListeners();

  try {
    const docRef = doc(db, 'brand_configs', slug);
    await setDoc(docRef, payload, { merge: true });

    // If marked primary, update all other documents in Firestore as well
    if (isPrimary) {
      for (const prod of cachedProducts) {
        if (prod.id !== slug && prod.is_primary_active) {
          prod.is_primary_active = false;
          await setDoc(doc(db, 'brand_configs', prod.id), { is_primary_active: false }, { merge: true });
        }
      }
    }
  } catch (err: any) {
    console.warn('[ProductConfigs] Firestore remote sync warning:', err.message);
  }
}

export async function setPrimaryActiveProduct(id: string): Promise<void> {
  cachedProducts.forEach((p) => {
    p.is_primary_active = p.id === id;
  });
  notifyListeners();

  try {
    for (const prod of cachedProducts) {
      const isPrimary = prod.id === id;
      await setDoc(doc(db, 'brand_configs', prod.id), { is_primary_active: isPrimary }, { merge: true });
    }
  } catch (err: any) {
    console.warn('[ProductConfigs] Set primary active warning:', err.message);
  }
}

export async function deleteProductConfig(id: string): Promise<void> {
  cachedProducts = cachedProducts.filter((p) => p.id !== id);
  if (cachedProducts.length === 0) {
    cachedProducts = [DEFAULT_SHINING_TAROT];
  }
  notifyListeners();

  try {
    await deleteDoc(doc(db, 'brand_configs', id));
  } catch (err: any) {
    console.warn('[ProductConfigs] Delete warning:', err.message);
  }
}

export async function toggleProductActive(id: string, is_active: boolean): Promise<void> {
  const prod = cachedProducts.find((p) => p.id === id);
  if (prod) {
    prod.is_active = is_active;
    notifyListeners();

    try {
      await setDoc(doc(db, 'brand_configs', id), { is_active }, { merge: true });
    } catch (err: any) {
      console.warn('[ProductConfigs] Toggle warning:', err.message);
    }
  }
}

export function useLiveBrandConfigs() {
  const [products, setProducts] = useState<ProductBrandConfig[]>(cachedProducts);
  const [activeProduct, setActiveProductState] = useState<ProductBrandConfig>(getActiveProduct());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initProductConfigsSubscription();
    const unsub = subscribeProductConfigs((updatedList, active) => {
      setProducts(updatedList);
      setActiveProductState(active);
    });
    return () => unsub();
  }, []);

  const activeProducts = products.filter((p) => p.is_active);

  const getProductById = (id: string): ProductBrandConfig | undefined => {
    return products.find((p) => p.id === id);
  };

  const getProductsByCategory = (category: string): ProductBrandConfig[] => {
    return products.filter((p) => p.category === category);
  };

  return {
    brands: products,
    products,
    activeBrands: activeProducts,
    activeProducts,
    activeProduct,
    loading,
    getProductById,
    getProductsByCategory,
    setActiveProduct: setPrimaryActiveProduct,
    saveProduct: saveProductConfig,
    deleteProduct: deleteProductConfig,
    toggleActive: toggleProductActive,
    promptContext: getProductPromptContext(activeProduct),
  };
}
