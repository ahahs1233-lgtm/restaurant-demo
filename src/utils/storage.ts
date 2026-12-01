import { DEMO_PRODUCTS } from '../data/demoProducts';
import { IRAQI_GOVERNORATES } from '../data/translations';
import { CartItem, Language, Order, Product, StoreSettings, UserProfile } from '../types/store';

const KEYS = {
  PRODUCTS: 'athar_products_v3',
  CART: 'athar_cart_v1',
  FAVORITES: 'athar_favorites_v1',
  ORDERS: 'athar_orders_v1',
  PROFILE: 'athar_profile_v1',
  LANG: 'athar_lang_v1',
  SETTINGS: 'athar_settings_v1',
};

export const DEFAULT_SETTINGS: StoreSettings = {
  whatsappNumber: '9647700000000',
  adminPassword: 'admin123',
  freeDeliveryThresholdIqd: 150000,
};

export const DEFAULT_PROFILE: UserProfile = {
  name: '',
  phone: '',
  governorateId: 'baghdad',
  address: '',
};

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(KEYS.PRODUCTS);
    if (!raw) {
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(DEMO_PRODUCTS));
      return DEMO_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEMO_PRODUCTS;
  } catch {
    return DEMO_PRODUCTS;
  }
}

export function saveProducts(products: Product[]): void {
  try {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  } catch {
    // ignore quota error
  }
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  try {
    localStorage.setItem(KEYS.CART, JSON.stringify(cart));
  } catch {
    // ignore
  }
}

export function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.FAVORITES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  try {
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(KEYS.ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]): void {
  try {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  } catch {
    // ignore
  }
}

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(KEYS.PROFILE);
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

export function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(KEYS.LANG);
    return raw === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.LANG, lang);
  } catch {
    // ignore
  }
}

export function loadSettings(): StoreSettings {
  try {
    const raw = localStorage.getItem(KEYS.SETTINGS);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: StoreSettings): void {
  try {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function formatIqd(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return lang === 'ar' ? `${formatted} د.ع` : `${formatted} IQD`;
}

export function getDiscountPercent(priceIqd: number, oldPriceIqd?: number): number {
  if (!oldPriceIqd || oldPriceIqd <= priceIqd) return 0;
  return Math.round(((oldPriceIqd - priceIqd) / oldPriceIqd) * 100);
}

export function buildWhatsappOrderUrl(
  order: Order,
  whatsappNumber: string,
  lang: Language
): string {
  const gov = IRAQI_GOVERNORATES.find((g) => g.id === order.governorateId);
  const govName = gov ? (lang === 'ar' ? gov.nameAr : gov.nameEn) : order.governorateId;

  const lines: string[] = [];
  if (lang === 'ar') {
    lines.push(`*طلب جديد من متجر أَثَر | ATHAR*`);
    lines.push(`رقم الطلب: ${order.orderNumber}`);
    lines.push(`------------------`);
    lines.push(`الاسم: ${order.customerName}`);
    lines.push(`الهاتف: ${order.phone}`);
    lines.push(`المحافظة: ${govName}`);
    lines.push(`العنوان: ${order.address}`);
    if (order.notes) lines.push(`ملاحظات: ${order.notes}`);
    lines.push(`طريقة الدفع: الدفع عند الاستلام`);
    lines.push(`------------------`);
    lines.push(`*القطع المطلوبة:*`);
    order.items.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.nameAr} (المقاس: ${item.size} · اللون: ${item.colorNameAr}) × ${item.quantity} = ${formatIqd(
          item.priceIqd * item.quantity,
          'ar'
        )}`
      );
    });
    lines.push(`------------------`);
    lines.push(`المجموع الفرعي: ${formatIqd(order.subtotalIqd, 'ar')}`);
    lines.push(
      `التوصيل: ${order.deliveryFeeIqd === 0 ? 'مجاني' : formatIqd(order.deliveryFeeIqd, 'ar')}`
    );
    lines.push(`*الإجمالي النهائي: ${formatIqd(order.totalIqd, 'ar')}*`);
  } else {
    lines.push(`*New Order — ATHAR Fashion House*`);
    lines.push(`Order Ref: ${order.orderNumber}`);
    lines.push(`------------------`);
    lines.push(`Name: ${order.customerName}`);
    lines.push(`Phone: ${order.phone}`);
    lines.push(`Governorate: ${govName}`);
    lines.push(`Address: ${order.address}`);
    if (order.notes) lines.push(`Notes: ${order.notes}`);
    lines.push(`Payment: Cash on Delivery`);
    lines.push(`------------------`);
    lines.push(`*Items:*`);
    order.items.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.nameEn} (Size: ${item.size} · Color: ${item.colorNameEn}) × ${item.quantity} = ${formatIqd(
          item.priceIqd * item.quantity,
          'en'
        )}`
      );
    });
    lines.push(`------------------`);
    lines.push(`Subtotal: ${formatIqd(order.subtotalIqd, 'en')}`);
    lines.push(
      `Delivery: ${order.deliveryFeeIqd === 0 ? 'Complimentary' : formatIqd(order.deliveryFeeIqd, 'en')}`
    );
    lines.push(`*Total: ${formatIqd(order.totalIqd, 'en')}*`);
  }

  const cleanPhone = whatsappNumber.replace(/[^\d]/g, '') || '9647700000000';
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
