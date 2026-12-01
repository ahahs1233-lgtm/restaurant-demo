import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Edit3,
  Image as ImageIcon,
  Lock,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  CategoryId,
  Language,
  Order,
  OrderStatus,
  Product,
  ProductColor,
  StoreSettings,
} from '../types/store';
import { COLOR_PALETTE, DEMO_PRODUCTS, STUDIO_IMAGES } from '../data/demoProducts';
import {
  CATEGORY_LABELS,
  IRAQI_GOVERNORATES,
  ORDER_STATUS_LABELS,
  UI_TEXT,
} from '../data/translations';
import { formatIqd } from '../utils/storage';

interface AdminDashboardViewProps {
  lang: Language;
  products: Product[];
  orders: Order[];
  settings: StoreSettings;
  onSaveProducts: (next: Product[]) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
  onSaveSettings: (next: StoreSettings) => void;
  onBack: () => void;
}

type AdminTab = 'products' | 'orders' | 'settings';

const PRESET_IMAGES = [
  { labelAr: 'معطف نسائي', labelEn: 'Women Coat', url: STUDIO_IMAGES.womenCoat },
  { labelAr: 'ترنش حريري', labelEn: 'Silk Trench', url: STUDIO_IMAGES.heroWomen },
  { labelAr: 'جاكيت رجالي', labelEn: 'Men Jacket', url: STUDIO_IMAGES.menJacket },
  { labelAr: 'بليزر رجالي', labelEn: 'Men Blazer', url: STUDIO_IMAGES.heroMen },
  { labelAr: 'طقم أطفال', labelEn: 'Kids Linen', url: STUDIO_IMAGES.kidsLinen },
  { labelAr: 'أحذية وحقائب', labelEn: 'Shoes & Bag', url: STUDIO_IMAGES.accessories },
];

const ALL_PALETTE_COLORS: ProductColor[] = Object.values(COLOR_PALETTE);

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Read failed'));
    reader.readAsDataURL(file);
  });
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  lang,
  products,
  orders,
  settings,
  onSaveProducts,
  onUpdateOrderStatus,
  onDeleteOrder,
  onSaveSettings,
  onBack,
}) => {
  const t = UI_TEXT[lang];
  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<AdminTab>('products');

  // Product Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('women');
  const [priceIqd, setPriceIqd] = useState('120000');
  const [oldPriceIqd, setOldPriceIqd] = useState('');
  const [sizesStr, setSizesStr] = useState('S, M, L, XL');
  const [selectedColorIds, setSelectedColorIds] = useState<string[]>(['black', 'camel']);
  const [imageUrl, setImageUrl] = useState(STUDIO_IMAGES.womenCoat);
  const [descriptionAr, setDescriptionAr] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isSpecialOffer, setIsSpecialOffer] = useState(false);

  // Settings State
  const [whatsappInput, setWhatsappInput] = useState(settings.whatsappNumber);
  const [newPassInput, setNewPassInput] = useState('');
  const [settingsSavedMsg, setSettingsSavedMsg] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === settings.adminPassword) {
      setUnlocked(true);
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError(t.wrongPassword);
    }
  };

  const openNewProductForm = () => {
    setEditingId(null);
    setNameAr('');
    setNameEn('');
    setCategory('women');
    setPriceIqd('120000');
    setOldPriceIqd('');
    setSizesStr('S, M, L, XL');
    setSelectedColorIds(['black', 'camel']);
    setImageUrl(STUDIO_IMAGES.womenCoat);
    setDescriptionAr('');
    setDescriptionEn('');
    setIsNewArrival(true);
    setIsBestSeller(false);
    setIsSpecialOffer(false);
    setFormOpen(true);
  };

  const openEditProductForm = (p: Product) => {
    setEditingId(p.id);
    setNameAr(p.nameAr);
    setNameEn(p.nameEn);
    setCategory(p.category);
    setPriceIqd(String(p.priceIqd));
    setOldPriceIqd(p.oldPriceIqd ? String(p.oldPriceIqd) : '');
    setSizesStr(p.sizes.join(', '));
    setSelectedColorIds(p.colors.map((c) => c.id));
    setImageUrl(p.images[0] || STUDIO_IMAGES.womenCoat);
    setDescriptionAr(p.descriptionAr);
    setDescriptionEn(p.descriptionEn);
    setIsNewArrival(Boolean(p.isNewArrival));
    setIsBestSeller(Boolean(p.isBestSeller));
    setIsSpecialOffer(Boolean(p.isSpecialOffer));
    setFormOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setImageUrl(dataUrl);
    } catch {
      // ignore invalid file
    }
  };

  const toggleColorId = (id: string) => {
    setSelectedColorIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(1000, Number(priceIqd) || 0);
    const numericOld = oldPriceIqd ? Number(oldPriceIqd) : undefined;
    const parsedSizes = sizesStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const chosenColors = ALL_PALETTE_COLORS.filter((c) =>
      selectedColorIds.includes(c.id)
    );

    const existing = editingId
      ? products.find((p) => p.id === editingId)
      : undefined;

    const productRecord: Product = {
      id: editingId || `p-${Date.now()}`,
      sku:
        existing?.sku ||
        `ATH-${category[0].toUpperCase()}${Math.floor(10 + Math.random() * 89)}`,
      nameAr: nameAr.trim() || nameEn.trim() || 'قطعة جديدة',
      nameEn: nameEn.trim() || nameAr.trim() || 'New Piece',
      category,
      priceIqd: numericPrice,
      oldPriceIqd:
        numericOld && numericOld > numericPrice ? numericOld : undefined,
      images: [imageUrl || STUDIO_IMAGES.womenCoat],
      sizes: parsedSizes.length > 0 ? parsedSizes : ['One Size'],
      colors: chosenColors.length > 0 ? chosenColors : [COLOR_PALETTE.black],
      descriptionAr:
        descriptionAr.trim() ||
        'تصميم عصري فاخر بخامات مختارة بعناية وجودة عالية.',
      descriptionEn:
        descriptionEn.trim() ||
        'Contemporary luxury design crafted from selected fine fabrics.',
      fabricAr: existing?.fabricAr || 'خامة مختارة فائقة الجودة.',
      fabricEn: existing?.fabricEn || 'Selected fine-grade fabric.',
      isNewArrival,
      isBestSeller,
      isSpecialOffer:
        isSpecialOffer || Boolean(numericOld && numericOld > numericPrice),
      createdAt: existing?.createdAt || Date.now(),
    };

    const nextProducts = editingId
      ? products.map((p) => (p.id === editingId ? productRecord : p))
      : [productRecord, ...products];

    onSaveProducts(nextProducts);
    setFormOpen(false);
    setEditingId(null);
  };

  const handleSaveSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...settings,
      whatsappNumber: whatsappInput.replace(/[^\d]/g, '') || settings.whatsappNumber,
      adminPassword: newPassInput.trim() || settings.adminPassword,
    });
    setNewPassInput('');
    setSettingsSavedMsg(true);
    window.setTimeout(() => setSettingsSavedMsg(false), 2000);
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-4 pt-12 pb-28">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 h-10 px-3 rounded-xl bg-[#F6F4EF] text-xs font-bold text-[#111111] mb-6 cursor-pointer"
        >
          {lang === 'ar' ? (
            <ArrowRight className="w-4 h-4" />
          ) : (
            <ArrowLeft className="w-4 h-4" />
          )}
          <span>{t.backToHome}</span>
        </button>

        <div className="bg-[#FAF8F3] border border-[#E6E2DA] rounded-3xl p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#111111] text-[#C6A152] flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-[#111111]">{t.adminLockTitle}</h1>
          <p className="text-xs text-[#5A5853] mt-2 leading-relaxed">
            {t.adminLockDesc}
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-3 text-start">
            <label className="block text-xs font-bold text-[#111111]">
              {t.adminPasswordLabel}
            </label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="••••••"
              autoComplete="current-password"
              className="w-full h-12 px-4 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
            />
            {authError && (
              <p className="text-xs font-bold text-red-600">{authError}</p>
            )}
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#111111] text-white text-sm font-bold hover:bg-[#242424] transition-colors cursor-pointer"
            >
              {t.unlockAdmin}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 pt-5 pb-28 lg:pb-16">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap mb-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-[#F6F4EF] flex items-center justify-center text-[#111111] cursor-pointer"
            aria-label={t.profile}
          >
            {lang === 'ar' ? (
              <ArrowRight className="w-4 h-4" />
            ) : (
              <ArrowLeft className="w-4 h-4" />
            )}
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-[#111111]">{t.adminPortal}</h1>
            <p className="text-xs text-[#6B675E]">{t.adminPortalSub}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setUnlocked(false)}
          className="h-10 px-4 rounded-xl border border-[#E6E2DA] text-xs font-bold text-[#5A5853] hover:text-[#111111] cursor-pointer"
        >
          {t.logoutAdmin}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1 bg-[#F6F4EF] rounded-2xl mb-6 max-w-md">
        {(
          [
            { id: 'products', label: t.adminProducts, icon: ShoppingBag, count: products.length },
            { id: 'orders', label: t.adminOrders, icon: Package, count: orders.length },
            { id: 'settings', label: t.adminSettings, icon: Settings },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const isActive = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex-1 h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-[#6B675E] hover:text-[#111111]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
              {'count' in item && typeof item.count === 'number' && (
                <span className="tabular-nums text-[10px] opacity-75">
                  ({item.count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: PRODUCTS */}
      {tab === 'products' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-extrabold text-[#111111]">
              {t.adminProducts} ({products.length})
            </h2>
            <button
              type="button"
              onClick={openNewProductForm}
              className="h-11 px-5 rounded-xl bg-[#111111] text-white text-xs font-bold flex items-center gap-2 hover:bg-[#242424] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addProduct}</span>
            </button>
          </div>

          {formOpen && (
            <form
              onSubmit={handleSaveProduct}
              className="bg-[#FAF8F3] border border-[#E6DFD0] rounded-3xl p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#111111]">
                  {editingId ? t.editProduct : t.addProduct}
                </h3>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="text-xs font-bold text-[#6B675E] hover:text-[#111111] cursor-pointer"
                >
                  {t.cancel}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.productNameAr} *
                  </label>
                  <input
                    type="text"
                    required
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.productNameEn}
                  </label>
                  <input
                    type="text"
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.category}
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as Exclude<CategoryId, 'all'>)
                    }
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
                  >
                    {(['women', 'men', 'kids', 'shoes', 'accessories'] as const).map(
                      (c) => (
                        <option key={c} value={c}>
                          {CATEGORY_LABELS[c][lang]}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.sizesInput}
                  </label>
                  <input
                    type="text"
                    value={sizesStr}
                    onChange={(e) => setSizesStr(e.target.value)}
                    placeholder="XS, S, M, L, XL"
                    dir="ltr"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.priceIqd} *
                  </label>
                  <input
                    type="number"
                    min={1000}
                    step={500}
                    required
                    value={priceIqd}
                    onChange={(e) => setPriceIqd(e.target.value)}
                    dir="ltr"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152] tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.oldPriceIqd}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={oldPriceIqd}
                    onChange={(e) => setOldPriceIqd(e.target.value)}
                    dir="ltr"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152] tabular-nums"
                  />
                </div>
              </div>

              {/* Colors */}
              <div>
                <span className="block text-xs font-bold text-[#111111] mb-2">
                  {t.color}
                </span>
                <div className="flex flex-wrap gap-2">
                  {ALL_PALETTE_COLORS.map((col) => {
                    const active = selectedColorIds.includes(col.id);
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => toggleColorId(col.id)}
                        className={`h-9 px-3 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                          active
                            ? 'border-[#111111] bg-white text-[#111111]'
                            : 'border-[#E6E2DA] bg-white/60 text-[#6B675E]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span>{lang === 'ar' ? col.nameAr : col.nameEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Image Upload & Studio Presets */}
              <div className="space-y-3">
                <span className="block text-xs font-bold text-[#111111]">
                  {t.productImage}
                </span>
                <div className="flex items-start gap-4 flex-wrap">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-20 h-26 rounded-2xl object-cover bg-[#EFECE4] border border-[#E6E2DA]"
                  />
                  <div className="flex-1 min-w-[220px] space-y-2.5">
                    <label className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white border border-[#E6E2DA] hover:border-[#111111] text-xs font-bold text-[#111111] cursor-pointer">
                      <ImageIcon className="w-4 h-4 text-[#8E6D28]" />
                      <span>{t.uploadImage}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>

                    <div>
                      <p className="text-[11px] font-semibold text-[#6B675E] mb-1.5">
                        {t.orChoosePreset}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {PRESET_IMAGES.map((preset) => (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() => setImageUrl(preset.url)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                              imageUrl === preset.url
                                ? 'bg-[#111111] text-white border-[#111111]'
                                : 'bg-white text-[#5A5853] border-[#E6E2DA]'
                            }`}
                          >
                            {lang === 'ar' ? preset.labelAr : preset.labelEn}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.description} (AR)
                  </label>
                  <textarea
                    rows={2}
                    value={descriptionAr}
                    onChange={(e) => setDescriptionAr(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    {t.description} (EN)
                  </label>
                  <textarea
                    rows={2}
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
                  />
                </div>
              </div>

              {/* Flags */}
              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                    className="w-4 h-4 accent-[#111111]"
                  />
                  <span>{t.markNew}</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBestSeller}
                    onChange={(e) => setIsBestSeller(e.target.checked)}
                    className="w-4 h-4 accent-[#111111]"
                  />
                  <span>{t.markBest}</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSpecialOffer}
                    onChange={(e) => setIsSpecialOffer(e.target.checked)}
                    className="w-4 h-4 accent-[#111111]"
                  />
                  <span>{t.markOffer}</span>
                </label>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="h-11 px-7 rounded-xl bg-[#111111] text-white text-xs font-bold hover:bg-[#242424] cursor-pointer"
                >
                  {t.saveProduct}
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="h-11 px-5 rounded-xl border border-[#E6E2DA] bg-white text-xs font-bold text-[#111111] cursor-pointer"
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {/* Product List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {products.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl border border-[#E6E2DA] bg-white flex items-center gap-3.5"
              >
                <img
                  src={p.images[0]}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-16 h-20 rounded-xl object-cover bg-[#F6F4EF] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold text-[#8E6D28]">
                    {CATEGORY_LABELS[p.category][lang]} · {p.sku}
                  </p>
                  <p className="text-sm font-bold text-[#111111] truncate">
                    {lang === 'ar' ? p.nameAr : p.nameEn}
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xs font-extrabold text-[#111111] tabular-nums">
                      {formatIqd(p.priceIqd, lang)}
                    </span>
                    {p.oldPriceIqd && (
                      <span className="text-[11px] text-[#8C8880] line-through tabular-nums">
                        {formatIqd(p.oldPriceIqd, lang)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditProductForm(p)}
                    className="h-9 px-3 rounded-xl bg-[#F6F4EF] hover:bg-[#EAE5DA] text-xs font-bold text-[#111111] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{t.edit}</span>
                  </button>

                  {confirmDeleteId === p.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onSaveProducts(products.filter((x) => x.id !== p.id));
                          setConfirmDeleteId(null);
                        }}
                        className="h-8 px-2.5 rounded-lg bg-red-600 text-white text-[11px] font-bold cursor-pointer"
                      >
                        {t.delete}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="h-8 px-2 rounded-lg bg-[#F6F4EF] text-[11px] font-bold text-[#111111] cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(p.id)}
                      className="h-9 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-xs font-bold text-red-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.delete}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="p-10 rounded-3xl border border-[#EFECE4] bg-[#FAF9F6] text-center">
              <p className="text-sm font-bold text-[#6B675E]">{t.noOrdersYet}</p>
            </div>
          ) : (
            orders.map((order) => {
              const gov = IRAQI_GOVERNORATES.find(
                (g) => g.id === order.governorateId
              );
              return (
                <div
                  key={order.id}
                  className="p-5 rounded-3xl border border-[#E6E2DA] bg-white space-y-3"
                >
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6B675E]">
                        <span className="font-extrabold text-[#111111] tabular-nums">
                          {order.orderNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {new Date(order.createdAt).toLocaleString(
                            lang === 'ar' ? 'ar-IQ' : 'en-US'
                          )}
                        </span>
                      </div>
                      <p className="text-sm font-extrabold text-[#111111] mt-1">
                        {order.customerName} —{' '}
                        <span dir="ltr" className="tabular-nums">
                          {order.phone}
                        </span>
                      </p>
                      <p className="text-xs text-[#5A5853] mt-0.5">
                        {gov ? (lang === 'ar' ? gov.nameAr : gov.nameEn) : ''} ·{' '}
                        {order.address}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(
                            order.id,
                            e.target.value as OrderStatus
                          )
                        }
                        className="h-9 px-3 rounded-xl border border-[#E6E2DA] bg-[#FAF8F3] text-xs font-bold text-[#111111] outline-none"
                      >
                        {(['new', 'processing', 'delivered', 'cancelled'] as const).map(
                          (st) => (
                            <option key={st} value={st}>
                              {ORDER_STATUS_LABELS[st][lang]}
                            </option>
                          )
                        )}
                      </select>

                      <button
                        type="button"
                        onClick={() => onDeleteOrder(order.id)}
                        className="w-9 h-9 rounded-xl bg-red-50 text-red-700 flex items-center justify-center cursor-pointer"
                        aria-label={t.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-[#EFECE4] pt-3 space-y-1.5 text-xs">
                    {order.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>
                          {lang === 'ar' ? it.nameAr : it.nameEn} ({it.size} ·{' '}
                          {lang === 'ar' ? it.colorNameAr : it.colorNameEn}) ×{' '}
                          {it.quantity}
                        </span>
                        <span className="font-bold tabular-nums">
                          {formatIqd(it.priceIqd * it.quantity, lang)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#EFECE4] pt-2.5 flex justify-between items-center text-sm">
                    <span className="font-bold text-[#5A5853]">{t.total}</span>
                    <span className="font-extrabold text-[#111111] tabular-nums">
                      {formatIqd(order.totalIqd, lang)}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3: SETTINGS */}
      {tab === 'settings' && (
        <div className="max-w-lg space-y-6">
          <form
            onSubmit={handleSaveSettingsSubmit}
            className="bg-[#FAF8F3] border border-[#E6E2DA] rounded-3xl p-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1.5">
                {t.whatsappSettingLabel}
              </label>
              <input
                type="text"
                value={whatsappInput}
                onChange={(e) => setWhatsappInput(e.target.value)}
                dir="ltr"
                placeholder="9647700000000"
                className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152] tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1.5">
                {t.newAdminPassLabel}
              </label>
              <input
                type="password"
                value={newPassInput}
                onChange={(e) => setNewPassInput(e.target.value)}
                placeholder="••••••"
                className="w-full h-11 px-3.5 rounded-xl border border-[#E6E2DA] bg-white text-sm outline-none focus:border-[#C6A152]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-[#111111] text-white text-xs font-bold cursor-pointer"
              >
                {t.saveSettings}
              </button>
              {settingsSavedMsg && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8E6D28]">
                  <Check className="w-4 h-4" />
                  {t.settingsSaved}
                </span>
              )}
            </div>
          </form>

          <button
            type="button"
            onClick={() => onSaveProducts(DEMO_PRODUCTS)}
            className="w-full h-12 rounded-2xl border border-[#E6E2DA] bg-white hover:border-[#111111] text-xs font-bold text-[#111111] flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#8E6D28]" />
            <span>{t.resetDemo}</span>
          </button>
        </div>
      )}
    </div>
  );
};
