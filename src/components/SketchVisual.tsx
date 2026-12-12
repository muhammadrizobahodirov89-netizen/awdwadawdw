import { useState } from 'react';
import { DressItem, SketchVariant } from '../data/dresses';

interface DressVisualProps {
  dress: DressItem;
  className?: string;
}

function AtelierSketchArtwork({
  variant,
  accentColor,
  swatchLabel,
}: {
  variant: SketchVariant;
  accentColor: string;
  swatchLabel: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F3F0EA] p-6 text-[#161616] select-none">
      <div className="flex items-center justify-between text-[11px] tracking-wider text-[#6A655D] uppercase">
        <span>Atelye Eskizi</span>
        <span className="tabular-nums">№ {variant === 'bridal-ivory' ? '04' : variant === 'velvet-kaftan' ? '05' : '06'}</span>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-4">
        {variant === 'bridal-ivory' && (
          <svg
            viewBox="0 0 220 300"
            className="h-full max-h-64 w-auto stroke-[#2C2A27]"
            fill="none"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Subtle drafting grid lines */}
            <line x1="110" y1="12" x2="110" y2="288" stroke="#D8D2C7" strokeDasharray="3 4" />
            <line x1="40" y1="96" x2="180" y2="96" stroke="#D8D2C7" strokeDasharray="3 4" />
            {/* Collar & bodice */}
            <path d="M98 34 Q110 39 122 34 L124 44 Q110 49 96 44 Z" fill="#FAF8F4" />
            <path d="M96 44 L76 58 L84 102 L136 102 L144 58 L124 44" fill="#FAF8F4" />
            {/* Flowing cape sleeves */}
            <path d="M76 58 Q50 96 44 164 Q64 156 80 124 L84 102" fill="#FDFCF9" />
            <path d="M144 58 Q170 96 176 164 Q156 156 140 124 L136 102" fill="#FDFCF9" />
            {/* Skirt drape */}
            <path d="M84 102 L58 264 Q110 278 162 264 L136 102 Z" fill="#FFFFFF" />
            <path d="M98 102 L86 266" stroke="#B6AEA0" />
            <path d="M122 102 L134 266" stroke="#B6AEA0" />
            {/* Suzani cuff embroidery detail */}
            <circle cx="54" cy="154" r="2.2" stroke={accentColor} />
            <circle cx="166" cy="154" r="2.2" stroke={accentColor} />
          </svg>
        )}

        {variant === 'velvet-kaftan' && (
          <svg
            viewBox="0 0 220 300"
            className="h-full max-h-64 w-auto stroke-[#2C2A27]"
            fill="none"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="110" y1="12" x2="110" y2="288" stroke="#D8D2C7" strokeDasharray="3 4" />
            {/* Open kaftan neckline & central zardozi trim */}
            <path d="M94 36 L110 74 L126 36" fill="#F9F6F1" />
            <path d="M94 36 L68 54 L46 134 L68 140 L82 92 L72 262 L148 262 L138 92 L152 140 L174 134 L152 54 L126 36" fill="#FAF7F4" />
            {/* Zardozi geometric central placket */}
            <rect x="106" y="74" width="8" height="188" fill="#EFE8DF" stroke={accentColor} strokeWidth="1" />
            <path d="M82 92 L138 92" stroke={accentColor} />
            {/* Cuff accents */}
            <path d="M48 128 L69 134" stroke={accentColor} strokeWidth="2" />
            <path d="M172 128 L151 134" stroke={accentColor} strokeWidth="2" />
          </svg>
        )}

        {variant === 'linen-everyday' && (
          <svg
            viewBox="0 0 220 300"
            className="h-full max-h-64 w-auto stroke-[#2C2A27]"
            fill="none"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="110" y1="12" x2="110" y2="288" stroke="#D8D2C7" strokeDasharray="3 4" />
            {/* Shirt collar */}
            <path d="M96 36 L110 56 L124 36 L110 44 Z" fill="#FAF8F4" />
            {/* Tailored bodice + rolled sleeves */}
            <path d="M96 36 L74 52 L60 112 L78 118 L86 80 L84 114 L136 114 L134 80 L142 118 L160 112 L146 52 L124 36" fill="#FAF8F4" />
            {/* Tied waist sash */}
            <rect x="83" y="114" width="54" height="8" fill="#E8E2D7" />
            <path d="M105 122 L95 154 L103 156 L110 122 L117 156 L125 154 L115 122" fill="#E8E2D7" />
            {/* Pleated A-line midi skirt */}
            <path d="M84 122 L66 254 Q110 260 154 254 L136 122 Z" fill="#FFFFFF" />
            <line x1="98" y1="122" x2="90" y2="256" stroke="#B6AEA0" />
            <line x1="122" y1="122" x2="130" y2="256" stroke="#B6AEA0" />
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#E2DDD3] pt-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-3.5 w-3.5 shrink-0 border border-black/15"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
          <span className="text-xs text-[#59554E] truncate">{swatchLabel}</span>
        </div>
        <span className="text-[11px] text-[#7A746B] whitespace-nowrap">Buyurtma</span>
      </div>
    </div>
  );
}

export function DressVisual({ dress, className = '' }: DressVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (dress.image && !imgFailed) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#EFEDE8] ${className}`}>
        <img
          src={dress.image}
          alt={dress.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
            dress.imageFocusClass || 'object-cover object-top'
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#F3F0EA] ${className}`}>
      <AtelierSketchArtwork
        variant={dress.sketchVariant || 'bridal-ivory'}
        accentColor={dress.accentColor}
        swatchLabel={dress.swatchLabel}
      />
    </div>
  );
}
