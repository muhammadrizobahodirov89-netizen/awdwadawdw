import { Check, Heart, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DressItem, DressSize, formatUZS } from '../data/dresses';
import { DressVisual } from './SketchVisual';

interface ProductModalProps {
  dress: DressItem | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onAddToCart: (dress: DressItem, size: DressSize, quantity: number) => void;
  onBookCustom: (dressName: string) => void;
  onClose: () => void;
}

export function ProductModal({
  dress,
  isSaved,
  onToggleSave,
  onAddToCart,
  onBookCustom,
  onClose,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<DressSize>('M');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (dress) {
      setSelectedSize(dress.sizes.includes('M') ? 'M' : dress.sizes[0]);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [dress]);

  useEffect(() => {
    if (!dress) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dress, onClose]);

  if (!dress) return null;

  const handleAdd = () => {
    onAddToCart(dress, selectedSize, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#FAF9F6] shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#FAF9F6]/90 text-[#161616] transition-colors hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Sticky Dress Visual */}
        <div className="aspect-[3/4] w-full bg-[#EFEDE8] md:col-span-6 md:aspect-auto md:min-h-[540px]">
          <DressVisual dress={dress} className="h-full w-full" />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6A655D]">
              <span>{dress.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#114B3F] font-medium">{dress.availability}</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#161616]"
            >
              {dress.name}
            </h2>

            <p className="mt-2 text-xl font-semibold tabular-nums text-[#161616]">
              {formatUZS(dress.price)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#4A4844]">{dress.description}</p>

            <div className="mt-5 space-y-2 border-y border-[#E5E2DC] py-4 text-xs text-[#4A4844]">
              <div className="flex justify-between gap-4">
                <span className="text-[#736E66]">Mato tarkibi</span>
                <span className="text-right font-medium text-[#161616]">{dress.fabric}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#736E66]">Muddat</span>
                <span className="text-right font-medium text-[#161616]">{dress.leadTime}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#736E66]">Parvarish</span>
                <span className="text-right text-[#4A4844] max-w-[230px]">{dress.careNote}</span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161616]">O‘lchamni tanlang</span>
                <button
                  type="button"
                  onClick={() => {
                    onBookCustom(dress.name);
                    onClose();
                  }}
                  className="text-[#114B3F] underline underline-offset-4 hover:text-[#0C382F] cursor-pointer"
                >
                  O‘lchovga yozilish
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {dress.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 min-w-[44px] px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F] ${
                        active
                          ? 'bg-[#161616] text-white'
                          : 'border border-[#D8D4CC] bg-white text-[#2A2927] hover:border-[#161616]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-xs font-medium text-[#161616]">Soni</span>
              <div className="inline-flex h-10 items-center border border-[#D8D4CC] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Sonini kamaytirish"
                  className="inline-flex h-full w-10 items-center justify-center text-[#161616] hover:bg-[#F2EFE9] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-medium tabular-nums text-[#161616]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Sonini oshirish"
                  className="inline-flex h-full w-10 items-center justify-center text-[#161616] hover:bg-[#F2EFE9] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={handleAdd}
              className="flex h-12 flex-1 items-center justify-center gap-2 bg-[#114B3F] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0C382F] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114B3F]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Savatga qo‘shildi</span>
                </>
              ) : (
                <span>Savatga qo‘shish</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(dress.id)}
              aria-label={isSaved ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga saqlash'}
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#114B3F] ${
                isSaved
                  ? 'border-[#114B3F] bg-[#114B3F]/10 text-[#114B3F]'
                  : 'border-[#D8D4CC] bg-white text-[#4A4844] hover:border-[#161616]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#114B3F]' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
