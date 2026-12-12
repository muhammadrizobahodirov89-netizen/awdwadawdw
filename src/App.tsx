import { ArrowRight, Heart, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AtelierSection, FittingBooking } from './components/AtelierSection';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { DressVisual } from './components/SketchVisual';
import {
  ATELIER_METRICS,
  DRESSES,
  DRESS_CATEGORIES,
  DressCategory,
  DressItem,
  DressSize,
  HERO_IMAGE,
  formatUZS,
} from './data/dresses';

const STORAGE_KEYS = {
  cart: 'umida_liboslari_cart_v1',
  saved: 'umida_liboslari_saved_v1',
  bookings: 'umida_liboslari_bookings_v1',
};

type SortMode = 'featured' | 'price-asc' | 'price-desc';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<DressCategory>('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [activeDress, setActiveDress] = useState<DressItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [preselectedModel, setPreselectedModel] = useState<string | undefined>(undefined);

  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      return raw ? (JSON.parse(raw) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.saved);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<FittingBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bookings);
      return raw ? (JSON.parse(raw) as FittingBooking[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const filteredDresses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = DRESSES.filter((dress) => {
      if (selectedCategory !== 'Barchasi' && dress.category !== selectedCategory) return false;
      if (showSavedOnly && !savedIds.includes(dress.id)) return false;
      if (!query) return true;
      return (
        dress.name.toLowerCase().includes(query) ||
        dress.category.toLowerCase().includes(query) ||
        dress.fabric.toLowerCase().includes(query)
      );
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortMode, showSavedOnly, savedIds]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (dress: DressItem, size: DressSize, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find(
        (entry) => entry.dress.id === dress.id && entry.size === size
      );
      if (existing) {
        return prev.map((entry) =>
          entry.dress.id === dress.id && entry.size === size
            ? { ...entry, quantity: Math.min(10, entry.quantity + quantity) }
            : entry
        );
      }
      return [...prev, { dress, size, quantity }];
    });
  };

  const handleUpdateQty = (dressId: string, size: DressSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.dress.id === dressId && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (dressId: string, size: DressSize) => {
    setCart((prev) =>
      prev.filter((entry) => !(entry.dress.id === dressId && entry.size === size))
    );
  };

  const handleBookCustom = (dressName: string) => {
    setPreselectedModel(dressName);
    const el = document.getElementById('individual');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCreateBooking = (data: Omit<FittingBooking, 'id'>): FittingBooking => {
    const newBooking: FittingBooking = {
      ...data,
      id: `${Math.floor(100 + Math.random() * 900)}`,
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#161616]">
      <Header cartCount={totalCartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        {/* Hero Split Showcase */}
        <section className="mx-auto max-w-6xl px-6 pt-10 pb-12 md:pt-14 md:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-xs font-medium tracking-wider text-[#114B3F] uppercase">
                Toshkent · Mualliflik Liboslar Uyi
              </p>

              <h1
                className="mt-4 font-serif font-semibold tracking-tight text-[#161616] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 4vw, 3.65rem)', lineHeight: 1.06 }}
              >
                Nafislik va milliy ruh uyg‘unligi
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#4A4844]">
                Umida Liboslari — tabiiy Marg‘ilon ipak adrasi, zamonaviy kechki bichim va
                shaxsiy o‘lchovingiz asosida yaratilgan ayollar liboslari to‘plami.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#kolleksiya"
                  className="inline-flex h-12 items-center gap-2.5 bg-[#114B3F] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0C382F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114B3F]"
                >
                  <span>Kolleksiyani ko‘rish</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#individual"
                  className="inline-flex h-12 items-center border border-[#D8D4CC] bg-white px-6 text-sm font-medium text-[#161616] transition-colors duration-150 hover:border-[#161616] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114B3F]"
                >
                  Individual buyurtma
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE9E2] lg:h-full">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Umida Liboslari atelyesidagi zumrad ipak va ikat yengli libos"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#EFECE5] p-8 text-center">
                    <div>
                      <p className="font-serif text-3xl text-[#161616]">Umida Liboslari</p>
                      <p className="mt-2 text-sm text-[#6A655D]">
                        Milliy va zamonaviy mualliflik to‘plami
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column studio metrics strip directly below hero split */}
          <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#E5E2DC] py-6 md:grid-cols-4">
            {ATELIER_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-serif text-2xl font-semibold tabular-nums text-[#161616] md:text-3xl">
                  {metric.value}
                </p>
                <p className="text-xs text-[#6A655D]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Collection Catalog */}
        <section id="kolleksiya" className="mx-auto max-w-6xl px-6 py-14 md:py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#114B3F] uppercase">
                Mavsumiy to‘plam
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#161616] md:text-4xl">
                Umida Liboslari kolleksiyasi
              </h2>
            </div>

            {/* Search & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#736E66]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Libos yoki mato qidirish..."
                  aria-label="Libos yoki mato qidirish"
                  className="h-10 w-56 border border-[#D8D4CC] bg-white pr-3 pl-9 text-xs text-[#161616] placeholder:text-[#8E887F] focus:border-[#114B3F] focus:outline-none"
                />
              </div>

              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Saralash tartibi"
                className="h-10 border border-[#D8D4CC] bg-white px-3 text-xs font-medium text-[#161616] focus:border-[#114B3F] focus:outline-none"
              >
                <option value="featured">Tavsiya etilgan</option>
                <option value="price-asc">Narxi: arzondan</option>
                <option value="price-desc">Narxi: qimmatdan</option>
              </select>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E2DC] pb-5">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Kategoriyalar">
              {DRESS_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`h-10 px-4 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F] ${
                      active
                        ? 'bg-[#161616] text-white'
                        : 'bg-[#F0EDE7] text-[#4A4844] hover:bg-[#E6E2DA] hover:text-[#161616]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowSavedOnly((prev) => !prev)}
              aria-pressed={showSavedOnly}
              className={`inline-flex h-10 items-center gap-2 border px-4 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F] ${
                showSavedOnly
                  ? 'border-[#114B3F] bg-[#114B3F]/10 text-[#114B3F]'
                  : 'border-[#D8D4CC] bg-white text-[#4A4844] hover:border-[#161616]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${showSavedOnly ? 'fill-[#114B3F]' : ''}`} aria-hidden="true" />
              <span>Sevimlilar</span>
              <span className="tabular-nums">({savedIds.length})</span>
            </button>
          </div>

          {/* 3-Column Product Grid */}
          {filteredDresses.length === 0 ? (
            <div className="my-14 border border-[#E5E2DC] bg-white px-6 py-14 text-center">
              <p className="font-serif text-2xl font-medium text-[#161616]">
                So‘rovingiz bo‘yicha libos topilmadi
              </p>
              <p className="mt-2 text-sm text-[#6A655D]">
                Filtrlarni tozalang yoki atelyega shaxsiy eskiz bo‘yicha murojaat qiling.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Barchasi');
                  setSearchQuery('');
                  setShowSavedOnly(false);
                }}
                className="mt-5 h-10 bg-[#114B3F] px-5 text-xs font-medium text-white hover:bg-[#0C382F] cursor-pointer"
              >
                Barcha liboslarni ko‘rsatish
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDresses.map((dress) => {
                const isSaved = savedIds.includes(dress.id);
                return (
                  <article
                    key={dress.id}
                    className="group flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5"
                  >
                    {/* Visual Slot (aspect 3:4 uniform) */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEDE8]">
                      <button
                        type="button"
                        onClick={() => setActiveDress(dress)}
                        className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114B3F]"
                        aria-label={`${dress.name} haqida batafsil ko'rish`}
                      >
                        <DressVisual dress={dress} className="h-full w-full" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleSave(dress.id)}
                        aria-label={isSaved ? 'Sevimlilardan olish' : 'Sevimlilarga qo‘shish'}
                        className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center bg-[#FAF9F6]/90 text-[#161616] transition-colors hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F]"
                      >
                        <Heart
                          className={`h-4 w-4 ${isSaved ? 'fill-[#114B3F] text-[#114B3F]' : ''}`}
                        />
                      </button>
                    </div>

                    {/* Uniform Card Metadata */}
                    <div className="mt-4 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[12px] tracking-wide text-[#6A655D] uppercase">
                          <span>{dress.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{dress.availability}</span>
                        </div>

                        <h3 className="mt-1.5 text-base font-semibold text-[#161616]">
                          <button
                            type="button"
                            onClick={() => setActiveDress(dress)}
                            className="text-left hover:text-[#114B3F] transition-colors cursor-pointer"
                          >
                            {dress.name}
                          </button>
                        </h3>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-4 border-t border-[#E5E2DC] pt-3">
                        <span className="text-[15px] font-semibold tabular-nums text-[#161616]">
                          {formatUZS(dress.price)}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            handleAddToCart(dress, dress.sizes.includes('M') ? 'M' : dress.sizes[0], 1);
                            setCartOpen(true);
                          }}
                          className="h-10 px-3.5 text-xs font-medium text-[#114B3F] border border-[#114B3F]/30 bg-white transition-colors hover:bg-[#114B3F] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F]"
                        >
                          Savatga
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Atelier & Individual Tailoring */}
        <AtelierSection
          preselectedModel={preselectedModel}
          bookings={bookings}
          onCreateBooking={handleCreateBooking}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer id="aloqa" className="border-t border-[#E5E2DC] bg-[#F9F8F6] py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#161616]">Umida Liboslari</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#59554E]">
                Milliy an’analar va zamonaviy didni birlashtirgan Toshkentdagi ayollar liboslari
                atelyesi.
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#4A4844] md:col-span-4">
              <p className="text-xs font-semibold tracking-wider text-[#161616] uppercase">
                Atelye manzili
              </p>
              <p>Toshkent sh., Yunusobod tumani, Amir Temur ko‘chasi, 48-uy</p>
              <p className="tabular-nums">Dushanba – Shanba: 10:00 – 19:00</p>
              <p className="tabular-nums">+998 71 200 48 12</p>
            </div>

            <div className="space-y-2 text-sm text-[#4A4844] md:col-span-3">
              <p className="text-xs font-semibold tracking-wider text-[#161616] uppercase">
                Bo‘limlar
              </p>
              <ul className="space-y-1.5">
                <li>
                  <a href="#kolleksiya" className="hover:text-[#114B3F]">
                    Kolleksiya
                  </a>
                </li>
                <li>
                  <a href="#atelye" className="hover:text-[#114B3F]">
                    Atelye falsafasi
                  </a>
                </li>
                <li>
                  <a href="#individual" className="hover:text-[#114B3F]">
                    Individual tikish
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5E2DC] pt-6 text-xs text-[#736E66] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Umida Liboslari. Barcha huquqlar himoyalangan.</p>
            <p>Toshkent · O‘zbekiston</p>
          </div>
        </div>
      </footer>

      <ProductModal
        dress={activeDress}
        isSaved={activeDress ? savedIds.includes(activeDress.id) : false}
        onToggleSave={handleToggleSave}
        onAddToCart={handleAddToCart}
        onBookCustom={handleBookCustom}
        onClose={() => setActiveDress(null)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}
