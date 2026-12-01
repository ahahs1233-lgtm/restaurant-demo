export type CategoryId =
  | 'all'
  | 'grills'
  | 'burgers'
  | 'mains'
  | 'pizza'
  | 'salads'
  | 'desserts'
  | 'drinks';

export type TabId = 'home' | 'menu' | 'cart' | 'reservation' | 'account';

export interface SizeOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ExtraOption {
  id: string;
  label: string;
  price: number;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: Exclude<CategoryId, 'all'>;
  basePrice: number;
  imageUrl: string;
  fallbackGradient: string;
  isPopular?: boolean;
  prepMinutes: number;
  calories: number;
  sizes: SizeOption[];
  extras: ExtraOption[];
}

export interface CartItem {
  key: string;
  dishId: string;
  sizeId: string;
  sizeLabel: string;
  sizePriceDelta: number;
  extraIds: string[];
  extraLabels: string[];
  extrasTotal: number;
  unitPrice: number;
  quantity: number;
}

export interface OrderRecordItem {
  dishId: string;
  name: string;
  sizeLabel: string;
  qty: number;
  lineTotal: number;
}

export interface OrderRecord {
  id: string;
  dateLabel: string;
  itemsSummary: string;
  itemCount: number;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  status: string;
  customerName: string;
  phone: string;
  address: string;
  notes?: string;
  items: OrderRecordItem[];
}

export interface ReservationRecord {
  id: string;
  guests: number;
  date: string;
  time: string;
  seating: string;
  name: string;
  phone: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  address: string;
}
