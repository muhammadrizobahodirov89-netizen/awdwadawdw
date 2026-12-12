export type DressCategory =
  | 'Barchasi'
  | 'Milliy liboslar'
  | 'Kechki liboslar'
  | 'Kelin liboslari'
  | 'Kundalik uslub';

export type DressSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'Individual';

export type SketchVariant = 'bridal-ivory' | 'velvet-kaftan' | 'linen-everyday';

export interface DressItem {
  id: string;
  name: string;
  category: Exclude<DressCategory, 'Barchasi'>;
  price: number;
  availability: string;
  fabric: string;
  leadTime: string;
  description: string;
  careNote: string;
  sizes: DressSize[];
  image?: string;
  imageFocusClass?: string;
  sketchVariant?: SketchVariant;
  accentColor: string;
  swatchLabel: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_umida_atelier_1797090654222.jpg';

export const DRESS_CATEGORIES: DressCategory[] = [
  'Barchasi',
  'Milliy liboslar',
  'Kechki liboslar',
  'Kelin liboslari',
  'Kundalik uslub',
];

export const DRESSES: DressItem[] = [
  {
    id: 'margilon-adras-midi',
    name: "Marg'ilon Adras Midi Libosi",
    category: 'Milliy liboslar',
    price: 1650000,
    availability: 'Mavjud',
    fabric: "100% qo'lda to'qilgan Marg'ilon ipak adrasi",
    leadTime: 'Tayyor — 24 soatda yetkazish',
    description:
      "Tabiiy bo'yoqlar bilan bezatilgan Marg'ilon adrasidan tikilgan nafis midi fason. Bel qismidagi yengil burmalar qomatni muvozanatli ko'rsatadi va kun davomida qulaylik beradi.",
    careNote: 'Quruq tozalash yoki sovuq suvda ehtiyotkor qo‘lda yuvish tavsiya etiladi.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Individual'],
    image: '/src/assets/images/dress_adras_modern_1797090655230.jpg',
    imageFocusClass: 'object-cover object-top',
    accentColor: '#114B3F',
    swatchLabel: 'Zumrad va fil suyagi ikat',
  },
  {
    id: 'zumrad-ipak-kechki',
    name: 'Zumrad Ipak Kechki Libos',
    category: 'Kechki liboslar',
    price: 2450000,
    availability: 'Mavjud',
    fabric: 'Og‘ir atlas ipak va qo‘lda tikilgan munchoqli yoqa',
    leadTime: 'Tayyor — 24 soatda yetkazish',
    description:
      "Tantanali oqshomlar uchun yaratilgan uzun zumrad rangli atlas ko'ylak. Yoqa va manjetlardagi mayda qo'l mehnati naqshlari libosga vazmin hashamat bag'ishlaydi.",
    careNote: 'Faqat professional quruq tozalash (ximchistka).',
    sizes: ['XS', 'S', 'M', 'L', 'Individual'],
    image: '/src/assets/images/dress_emerald_silk_1797090656071.jpg',
    imageFocusClass: 'object-cover object-top',
    accentColor: '#0F4438',
    swatchLabel: 'To‘q zumrad atlas ipak',
  },
  {
    id: 'shoyi-ikat-maxi',
    name: 'Shoyi Ikat Yengli Maxi Libos',
    category: 'Milliy liboslar',
    price: 2100000,
    availability: 'Cheklangan seriya',
    fabric: "Sof shoyi asos, Marg'ilon shoyi ikat yenglar",
    leadTime: 'Tayyor — 1–2 ish kuni',
    description:
      "Zamonaviy tekis bichim va an'anaviy ikat naqshli keng yenglar uyg'unligi. Belbog'i bilan ham, erkin holatda ham kiyish uchun moslangan mualliflik modeli.",
    careNote: 'Bug‘li dazmollash va quruq tozalash tavsiya etiladi.',
    sizes: ['S', 'M', 'L', 'XL', 'Individual'],
    image: '/src/assets/images/hero_umida_atelier_1797090654222.jpg',
    imageFocusClass: 'object-cover object-[33%_14%]',
    accentColor: '#165B4C',
    swatchLabel: 'Zumrad shoyi va ikat',
  },
  {
    id: 'oq-ipak-nikoh',
    name: 'Oq Ipak Nikoh Libosi',
    category: 'Kelin liboslari',
    price: 3800000,
    availability: 'Buyurtma asosida',
    fabric: 'Tabiiy marvarid rangli krep-ipak va kumush suzani',
    leadTime: '7–10 kun individual tikish',
    description:
      "Nikoh marosimlari uchun yopiq yoqali, yengil yelka pelerini va yeng uchlarida nozik kumush ip bilan ishlangan suzani gulli eksklyuziv kelin ko'ylagi.",
    careNote: 'Atelye tomonidan maxsus g‘ilof va parvarish yo‘riqnomasi bilan topshiriladi.',
    sizes: ['XS', 'S', 'M', 'L', 'Individual'],
    sketchVariant: 'bridal-ivory',
    accentColor: '#8B7E6A',
    swatchLabel: 'Marvarid oq krep-ipak',
  },
  {
    id: 'baxmal-zardozi-kaftan',
    name: "Baxmal Zardo'zi Kaftan",
    category: 'Kechki liboslar',
    price: 2900000,
    availability: 'Buyurtma asosida',
    fabric: 'Ipak baxmal va mat oltin ipda zardo‘zi hoshiya',
    leadTime: '5–7 kun individual tikish',
    description:
      "Buxoro zardo'zlik an'analaridan ilhomlangan chuqur olcha rangli baxmal kaftan. Yengil va nafis tushishi bilan bayramona kechalar uchun mukammal tanlov.",
    careNote: 'Zardo‘zi qismlarni bug‘lamasdan, teskari tomondan ehtiyotlab saqlang.',
    sizes: ['S', 'M', 'L', 'XL', 'Individual'],
    sketchVariant: 'velvet-kaftan',
    accentColor: '#6D2136',
    swatchLabel: 'Chuqur olcha baxmal',
  },
  {
    id: 'tabiiy-zigir-koylak',
    name: "Tabiiy Zig'ir Kundalik Ko'ylak",
    category: 'Kundalik uslub',
    price: 1150000,
    availability: 'Buyurtma asosida',
    fabric: '70% yumshoq zig‘ir (lyon) va 30% xom ipak',
    leadTime: '3–5 kun tayyorlash',
    description:
      "Issiq fasl va ish kunlari uchun havo o'tkazuvchi tabiiy matodan tikilgan minimalist ko'ylak. Aniq yelka chizig'i va olinadigan kamar kundalik ko'rinishga tartib beradi.",
    careNote: '30°C haroratda yumshoq rejimda yuvish mumkin.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sketchVariant: 'linen-everyday',
    accentColor: '#A89B87',
    swatchLabel: 'Qumrang tabiiy zig‘ir',
  },
];

export const ATELIER_METRICS = [
  { value: '120+', label: 'Mualliflik andozalari' },
  { value: '100%', label: "Tabiiy Marg'ilon ipagi" },
  { value: '7 kun', label: 'Individual tikish muddati' },
  { value: 'Bepul', label: "Toshkent bo'ylab yetkazish" },
];

export const CLIENT_STORIES = [
  {
    name: 'Dilnoza Karimova',
    role: 'Arxitektor, Toshkent',
    quote:
      "Nikoh marosimim uchun tayyor andozalar ko'nglimga o'tirmagan edi. Umida Liboslari atelyesida 2 marta o'lchov olinib, 8 kunda yelkamga quyib qo'ygandek oq ipak ko'ylak tikib berishdi.",
  },
  {
    name: 'Madina Rustamova',
    role: 'Musiqachi, Samarqand',
    quote:
      "Sahna chiqishlari uchun Marg'ilon adrasidan zamonaviy midi libos buyurtma qildim. Rangi suvda oqmaydi, bichimi esa harakatga umuman xalaqit bermaydi.",
  },
];

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}
