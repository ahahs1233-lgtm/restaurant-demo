export type Language = 'ar' | 'en';

export type CategoryId = 'all' | 'women' | 'men' | 'kids' | 'shoes' | 'accessories';

export type ScreenId =
  | 'home'
  | 'categories'
  | 'product'
  | 'cart'
  | 'checkout'
  | 'favorites'
  | 'profile';

export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface ProductColor {
  id: string;
  nameAr: string;
  nameEn: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  nameAr: string;
  nameEn: string;
  category: Exclude<CategoryId, 'all'>;
  priceIqd: number;
  oldPriceIqd?: number;
  images: string[];
  imagePosition?: string;
  sizes: string[];
  colors: ProductColor[];
  descriptionAr: string;
  descriptionEn: string;
  fabricAr: string;
  fabricEn: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isSpecialOffer?: boolean;
  createdAt: number;
}

export interface CartItem {
  key: string; // `${productId}__${size}__${colorId}`
  productId: string;
  size: string;
  colorId: string;
  quantity: number;
}

export type OrderStatus = 'new' | 'processing' | 'delivered' | 'cancelled';

export interface OrderItemSnapshot {
  productId: string;
  nameAr: string;
  nameEn: string;
  priceIqd: number;
  size: string;
  colorNameAr: string;
  colorNameEn: string;
  colorHex: string;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  governorateId: string;
  address: string;
  notes: string;
  paymentMethod: 'cod';
  items: OrderItemSnapshot[];
  subtotalIqd: number;
  deliveryFeeIqd: number;
  totalIqd: number;
  status: OrderStatus;
  createdAt: number;
}

export interface UserProfile {
  name: string;
  phone: string;
  governorateId: string;
  address: string;
}

export interface StoreSettings {
  whatsappNumber: string; // e.g. 9647700000000
  adminPassword: string;  // default admin123
  freeDeliveryThresholdIqd: number;
}

export interface HeroSlide {
  id: string;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  ctaAr: string;
  ctaEn: string;
  image: string;
  targetCategory: CategoryId;
  filterOfferOnly?: boolean;
}

export interface Governorate {
  id: string;
  nameAr: string;
  nameEn: string;
  deliveryFeeIqd: number;
}
