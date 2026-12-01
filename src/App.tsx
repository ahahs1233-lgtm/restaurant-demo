import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DISHES } from './data/menuData';
import {
  CartItem,
  CategoryId,
  Dish,
  OrderRecord,
  ReservationRecord,
  TabId,
  UserProfile,
} from './types/restaurant';
import {
  loadCart,
  loadCoupon,
  loadOrders,
  loadProfile,
  loadReservations,
  saveCart,
  saveCoupon,
  saveOrders,
  saveProfile,
  saveReservations,
} from './utils/restaurantStorage';
import { ThawqHeader } from './components/ThawqHeader';
import { ThawqBottomNav } from './components/ThawqBottomNav';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { CartView } from './components/CartView';
import { ReservationView } from './components/ReservationView';
import { AccountView } from './components/AccountView';
import { DishSheet } from './components/DishSheet';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [menuCategory, setMenuCategory] = useState<CategoryId>('all');
  const [menuSearch, setMenuSearch] = useState('');
  const [sheetDish, setSheetDish] = useState<Dish | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [coupon, setCoupon] = useState<string>(() => loadCoupon());
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    loadReservations()
  );
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleChangeTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToMenu = (category: CategoryId = 'all') => {
    setMenuCategory(category);
    handleChangeTab('menu');
  };

  const addConfiguredToCart = (
    dish: Dish,
    sizeId: string,
    extraIds: string[],
    quantity: number
  ) => {
    const size = dish.sizes.find((s) => s.id === sizeId) || dish.sizes[0];
    const sortedExtras = [...extraIds].sort();
    const extras = dish.extras.filter((ex) => sortedExtras.includes(ex.id));
    const extrasTotal = extras.reduce((sum, ex) => sum + ex.price, 0);
    const unitPrice = dish.basePrice + (size?.priceDelta || 0) + extrasTotal;
    const key = `${dish.id}__${size.id}__${sortedExtras.join(',')}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      const next = existing
        ? prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [
            ...prev,
            {
              key,
              dishId: dish.id,
              sizeId: size.id,
              sizeLabel: size.label,
              sizePriceDelta: size.priceDelta,
              extraIds: sortedExtras,
              extraLabels: extras.map((e) => e.label),
              extrasTotal,
              unitPrice,
              quantity,
            },
          ];
      saveCart(next);
      return next;
    });

    showToast(`تمت إضافة "${dish.name}" إلى السلة`);
  };

  const handleQuickAdd = (dish: Dish) => {
    const defaultSize = dish.sizes[0];
    addConfiguredToCart(dish, defaultSize.id, [], 1);
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0);
      saveCart(next);
      return next;
    });
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.key !== key);
      saveCart(next);
      return next;
    });
  };

  const handleApplyCoupon = (code: string) => {
    setCoupon(code);
    saveCoupon(code);
  };

  const handlePlaceOrder = (order: OrderRecord, updatedProfile: UserProfile) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      saveOrders(next);
      return next;
    });
    setProfile(updatedProfile);
    saveProfile(updatedProfile);
    setCart([]);
    saveCart([]);
    setCoupon('');
    saveCoupon('');
  };

  const handleConfirmReservation = (record: ReservationRecord) => {
    setReservations((prev) => {
      const next = [record, ...prev];
      saveReservations(next);
      return next;
    });
  };

  const handleSaveProfile = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    showToast('تم حفظ بيانات الحساب');
  };

  const handleReorder = (order: OrderRecord) => {
    setCart((prev) => {
      let next = [...prev];
      for (const orderItem of order.items) {
        const dish = DISHES.find((d) => d.id === orderItem.dishId);
        if (!dish) continue;
        const defaultSize = dish.sizes[0];
        const key = `${dish.id}__${defaultSize.id}__`;
        const existing = next.find((c) => c.key === key);
        if (existing) {
          next = next.map((c) =>
            c.key === key
              ? { ...c, quantity: c.quantity + orderItem.qty }
              : c
          );
        } else {
          next.push({
            key,
            dishId: dish.id,
            sizeId: defaultSize.id,
            sizeLabel: defaultSize.label,
            sizePriceDelta: defaultSize.priceDelta,
            extraIds: [],
            extraLabels: [],
            extrasTotal: 0,
            unitPrice: dish.basePrice + defaultSize.priceDelta,
            quantity: orderItem.qty,
          });
        }
      }
      saveCart(next);
      return next;
    });
    handleChangeTab('cart');
    showToast('تمت إعادة إضافة عناصر الطلب إلى السلة');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0e0e0e] text-[#F6F1E7]">
      <ThawqHeader
        activeTab={activeTab}
        onSelectHome={() => handleChangeTab('home')}
      />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'home' && (
              <HomeView
                onOpenSheet={setSheetDish}
                onQuickAdd={handleQuickAdd}
                onGoToMenu={handleGoToMenu}
              />
            )}

            {activeTab === 'menu' && (
              <MenuView
                selectedCategory={menuCategory}
                searchQuery={menuSearch}
                onCategoryChange={setMenuCategory}
                onSearchChange={setMenuSearch}
                onOpenSheet={setSheetDish}
                onQuickAdd={handleQuickAdd}
              />
            )}

            {activeTab === 'cart' && (
              <CartView
                cart={cart}
                appliedCoupon={coupon}
                profile={profile}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onApplyCoupon={handleApplyCoupon}
                onPlaceOrder={handlePlaceOrder}
                onGoToMenu={() => handleChangeTab('menu')}
                onGoToHome={() => handleChangeTab('home')}
                onGoToAccount={() => handleChangeTab('account')}
              />
            )}

            {activeTab === 'reservation' && (
              <ReservationView
                profile={profile}
                onConfirmReservation={handleConfirmReservation}
              />
            )}

            {activeTab === 'account' && (
              <AccountView
                profile={profile}
                orders={orders}
                reservations={reservations}
                onSaveProfile={handleSaveProfile}
                onReorder={handleReorder}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer line */}
      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-28 border-t border-white/[0.06] text-center">
        <p className="text-xs text-[#7F776B]">تصميم أحمد ديجتل</p>
      </footer>

      {/* Added-to-cart Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-[#1C1A16]/95 backdrop-blur-xl border border-[#d9a441]/35 px-4 py-3 shadow-2xl shadow-black/70 flex items-center justify-between gap-3"
          >
            <span className="text-xs font-bold text-[#F6F1E7] truncate">
              {toastMessage}
            </span>
            {activeTab !== 'cart' && (
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  handleChangeTab('cart');
                }}
                className="text-xs font-extrabold text-[#d9a441] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                عرض السلة
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <ThawqBottomNav
        activeTab={activeTab}
        cartCount={cartCount}
        onChangeTab={handleChangeTab}
      />

      <DishSheet
        dish={sheetDish}
        onClose={() => setSheetDish(null)}
        onAddToCart={addConfiguredToCart}
      />
    </div>
  );
}
