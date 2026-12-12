import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DressItem, DressSize, formatUZS } from '../data/dresses';
import { DressVisual } from './SketchVisual';

export interface CartEntry {
  dress: DressItem;
  size: DressSize;
  quantity: number;
}

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  total: number;
  itemsCount: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (dressId: string, size: DressSize, delta: number) => void;
  onRemoveItem: (dressId: string, size: DressSize) => void;
  onClearCart: () => void;
}

const FREE_DELIVERY_THRESHOLD = 1500000;
const DELIVERY_FEE = 45000;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Yetkazilganda naqd');
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.dress.price * entry.quantity, 0);
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const deliveryCost = freeDelivery ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryCost;
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.replace(/\D/g, '').length < 9 || !address.trim()) {
      setErrorMsg("Iltimos, ism, telefon raqami va yetkazib berish manzilini to'liq kiriting.");
      return;
    }

    setErrorMsg('');
    const orderNum = `UL-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
      total: grandTotal,
      itemsCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Xarid savati"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2DC] px-6 py-5">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Savatga qaytish"
                className="inline-flex h-8 w-8 items-center justify-center text-[#4A4844] hover:text-[#161616] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif text-2xl font-semibold text-[#161616]">
              {step === 'bag' && `Savat (${totalCount})`}
              {step === 'checkout' && 'Buyurtmani rasmiylashtirish'}
              {step === 'confirmed' && 'Buyurtma tasdiqlandi'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Savatni yopish"
            className="inline-flex h-10 w-10 items-center justify-center text-[#4A4844] hover:text-[#161616] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && receipt && (
            <div className="space-y-6">
              <div className="flex items-start gap-3 border border-[#114B3F]/25 bg-[#114B3F]/5 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#114B3F]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#161616]">
                    Buyurtma #{receipt.orderNumber} qabul qilindi
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A4844]">
                    Atelye menejerimiz 30 daqiqa ichida siz bilan bog‘lanib, yetkazib berish vaqtini tasdiqlaydi.
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#E5E2DC] pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#6A655D]">Buyurtmachi</span>
                  <span className="font-medium text-[#161616]">{receipt.customerName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6A655D]">Telefon</span>
                  <span className="font-medium tabular-nums text-[#161616]">{receipt.phone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6A655D]">Manzil</span>
                  <span className="text-right font-medium text-[#161616]">{receipt.address}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6A655D]">To‘lov turi</span>
                  <span className="font-medium text-[#161616]">{receipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#E5E2DC] pt-3">
                  <span className="font-medium text-[#161616]">Jami summa ({receipt.itemsCount} ta)</span>
                  <span className="font-semibold tabular-nums text-[#161616]">
                    {formatUZS(receipt.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="h-11 w-full bg-[#161616] text-xs font-medium tracking-wide text-white hover:bg-[#2C2A27] cursor-pointer"
              >
                Kolleksiyaga qaytish
              </button>
            </div>
          )}

          {step === 'bag' && items.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#E5E2DC] bg-white text-[#6A655D]">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-xl font-medium text-[#161616]">
                Savatingiz hozircha bo‘sh
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#6A655D]">
                Kolleksiyadan o‘zingizga ma’qul libosni tanlang yoki individual tikishga yoziling.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 h-10 bg-[#114B3F] px-5 text-xs font-medium text-white hover:bg-[#0C382F] cursor-pointer"
              >
                Liboslarni ko‘rish
              </button>
            </div>
          )}

          {step === 'bag' && items.length > 0 && (
            <div className="space-y-5">
              <div className="border border-[#E5E2DC] bg-white p-3.5 text-xs text-[#4A4844]">
                {freeDelivery ? (
                  <p className="font-medium text-[#114B3F]">
                    Toshkent shahri bo‘ylab bepul yetkazib berish faollashtirildi.
                  </p>
                ) : (
                  <p>
                    Bepul yetkazib berish uchun yana{' '}
                    <span className="font-semibold tabular-nums text-[#161616]">
                      {formatUZS(FREE_DELIVERY_THRESHOLD - subtotal)}
                    </span>{' '}
                    qo‘shing.
                  </p>
                )}
              </div>

              <ul className="divide-y divide-[#E5E2DC]">
                {items.map(({ dress, size, quantity }) => (
                  <li key={`${dress.id}-${size}`} className="flex gap-4 py-4">
                    <div className="h-24 w-18 shrink-0 overflow-hidden bg-[#EFEDE8]">
                      <DressVisual dress={dress} className="h-full w-full" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-[#161616]">
                            {dress.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#6A655D]">O‘lcham: {size}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(dress.id, size)}
                          aria-label={`${dress.name} libosini olib tashlash`}
                          className="p-1 text-[#7A746B] hover:text-[#161616] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex h-8 items-center border border-[#D8D4CC] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dress.id, size, -1)}
                            aria-label="Kamaytirish"
                            className="inline-flex h-full w-8 items-center justify-center text-[#161616] hover:bg-[#F2EFE9] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dress.id, size, 1)}
                            aria-label="Oshirish"
                            className="inline-flex h-full w-8 items-center justify-center text-[#161616] hover:bg-[#F2EFE9] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#161616]">
                          {formatUZS(dress.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {errorMsg && (
                <p className="border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                  {errorMsg}
                </p>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#161616]">
                  Ism va familiyangiz
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Masalan: Nilufar Karimova"
                  className="mt-1.5 h-11 w-full border border-[#D8D4CC] bg-white px-3.5 text-sm text-[#161616] placeholder:text-[#99938A] focus:border-[#114B3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#161616]">
                  Telefon raqamingiz
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="mt-1.5 h-11 w-full border border-[#D8D4CC] bg-white px-3.5 text-sm tabular-nums text-[#161616] focus:border-[#114B3F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-[#161616]">
                  Yetkazib berish manzili
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Shahar, tuman, ko'cha va uy raqami"
                  className="mt-1.5 w-full border border-[#D8D4CC] bg-white p-3.5 text-sm text-[#161616] placeholder:text-[#99938A] focus:border-[#114B3F] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#161616]">To‘lov usuli</span>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  {['Yetkazilganda naqd', 'Karta orqali (Payme / Click)', 'Atelyeda to‘lash'].map(
                    (method) => (
                      <label
                        key={method}
                        className={`flex cursor-pointer items-center justify-between border px-3.5 py-2.5 text-xs transition-colors ${
                          paymentMethod === method
                            ? 'border-[#114B3F] bg-[#114B3F]/5 font-medium text-[#161616]'
                            : 'border-[#D8D4CC] bg-white text-[#4A4844]'
                        }`}
                      >
                        <span>{method}</span>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="accent-[#114B3F]"
                        />
                      </label>
                    )
                  )}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-[#E5E2DC] bg-white px-6 py-5">
            <div className="space-y-1.5 text-xs text-[#6A655D]">
              <div className="flex justify-between">
                <span>Mahsulotlar</span>
                <span className="tabular-nums text-[#161616]">{formatUZS(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Yetkazib berish</span>
                <span className="tabular-nums text-[#161616]">
                  {freeDelivery ? 'Bepul' : formatUZS(deliveryCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5E2DC] pt-2 text-sm font-semibold text-[#161616]">
                <span>Jami to‘lov</span>
                <span className="tabular-nums">{formatUZS(grandTotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 h-12 w-full bg-[#114B3F] text-sm font-medium text-white transition-colors hover:bg-[#0C382F] cursor-pointer"
              >
                Buyurtma berish
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="mt-4 h-12 w-full bg-[#114B3F] text-sm font-medium text-white transition-colors hover:bg-[#0C382F] cursor-pointer"
              >
                Buyurtmani tasdiqlash
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
