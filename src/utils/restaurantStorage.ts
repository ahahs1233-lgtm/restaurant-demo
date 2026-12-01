import {
  CartItem,
  OrderRecord,
  ReservationRecord,
  UserProfile,
} from '../types/restaurant';
import { DEFAULT_PROFILE, INITIAL_PAST_ORDERS } from '../data/menuData';

const KEYS = {
  cart: 'thawq_cart_v1',
  orders: 'thawq_orders_v1',
  reservations: 'thawq_reservations_v1',
  profile: 'thawq_profile_v1',
  coupon: 'thawq_coupon_v1',
};

export function formatIQD(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} د.ع`;
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEYS.cart);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  try {
    localStorage.setItem(KEYS.cart, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function loadCoupon(): string {
  try {
    return localStorage.getItem(KEYS.coupon) || '';
  } catch {
    return '';
  }
}

export function saveCoupon(code: string): void {
  try {
    if (code) {
      localStorage.setItem(KEYS.coupon, code);
    } else {
      localStorage.removeItem(KEYS.coupon);
    }
  } catch {
    // ignore
  }
}

export function loadOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(KEYS.orders);
    if (!raw) return INITIAL_PAST_ORDERS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_PAST_ORDERS;
  } catch {
    return INITIAL_PAST_ORDERS;
  }
}

export function saveOrders(orders: OrderRecord[]): void {
  try {
    localStorage.setItem(KEYS.orders, JSON.stringify(orders));
  } catch {
    // ignore
  }
}

export function loadReservations(): ReservationRecord[] {
  try {
    const raw = localStorage.getItem(KEYS.reservations);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReservations(reservations: ReservationRecord[]): void {
  try {
    localStorage.setItem(KEYS.reservations, JSON.stringify(reservations));
  } catch {
    // ignore
  }
}

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(KEYS.profile);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      name: parsed?.name || DEFAULT_PROFILE.name,
      phone: parsed?.phone || DEFAULT_PROFILE.phone,
      address: parsed?.address || DEFAULT_PROFILE.address,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(KEYS.profile, JSON.stringify(profile));
  } catch {
    // ignore
  }
}
