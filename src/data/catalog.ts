export type ProductCategory =
  | 'koylaklar'
  | 'kostyumlar'
  | 'kardigan'
  | 'uy'
  | 'romollar';

export type OccasionTag =
  | 'kundalik'
  | 'mehmonchilik'
  | 'umra'
  | 'sovga'
  | 'uy';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  occasion: OccasionTag[];
  fabric: string;
  fabricOrigin: string;
  price: number;
  sizes: number[];
  colors: string[];
  imageUrl?: string;
  svgTheme?: 'navy-floral' | 'sage-home' | 'silk-shawl';
  shortNote: string;
  benefits: [string, string, string];
  fitNote: string;
  recommendedPairId?: string;
  giftReady: boolean;
}

export const STORE_INFO = {
  brandName: 'Omina Liboslari',
  address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 18-uy (Mo'ljal: Chilonzor metro bekati yonida)",
  hours: 'Har kuni 09:30 dan 20:30 gacha',
  deliveryTashkent: "Toshkent bo'ylab uyingizgacha (kiyinib ko'rish imkoniyati bilan)",
  deliveryRegions: 'Viloyatlarga pochta orqali 1–2 kunda',
  guarantee: "O'lcham to'g'ri kelmasa, 3 kun ichida bepul almashtirib berish kafolati",
  payments: ['Naqd', 'Click', 'Payme', 'Uzum Nasiya'],
  phone: '+998 (90) 412-45-67',
  telegram: '@omina_liboslari',
  giftWrapPrice: 35000,
};

export const CATEGORY_OPTIONS: { id: ProductCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'koylaklar', label: "Ko'ylaklar" },
  { id: 'kostyumlar', label: 'Kostyum-yubka va shimlar' },
  { id: 'kardigan', label: 'Kardigan va nimchalar' },
  { id: 'uy', label: 'Uy kiyimlari' },
  { id: 'romollar', label: "Ro'mol va sharflar" },
];

export const CATALOG_ITEMS: Product[] = [
  {
    id: 'zumrad-shtapel',
    name: '«Zumrad» Kashtali Shtapel Ko‘ylak',
    category: 'koylaklar',
    categoryLabel: "Oqshom va mehmonchilik ko'ylagi",
    occasion: ['mehmonchilik', 'sovga', 'kundalik'],
    fabric: '100% tabiiy Turkiya shtapeli',
    fabricOrigin: 'Turkiya matosi',
    price: 385000,
    sizes: [48, 50, 52, 54, 56, 58, 60, 62],
    colors: ['Zumrad yashil', 'To‘q ko‘k'],
    imageUrl: '/src/assets/images/dress_emerald_staple_1797090529799.jpg',
    shortNote:
      "Ko'krak qismida nozik ohangdosh kashtasi bor, yengil va keng bichimli sipoh ko'ylak.",
    benefits: [
      '100% tabiiy shtapel — terlatmaydi, issiqda salqin tutib, badan nafas olishini ta’minlaydi.',
      'Qorin va yelka qismini siqmaydigan keng (svobodniy) bichim, namoz o‘qish va harakatlanishga juda qulay.',
      'Sifatli tikilgan: yuvilganda rangi chiqmaydi, kirishib ketmaydi va deyarli g‘ijim bo‘lmaydi.',
    ],
    fitNote: "To'laqonli qomatga ham juda chiroyli tushadi, o'z o'lchamingizni tanlash tavsiya etiladi.",
    recommendedPairId: 'shoyi-romol-tilla',
    giftReady: true,
  },
  {
    id: 'marvarid-kostyum',
    name: '«Marvarid» Tunika va Keng Shim Kostyumi',
    category: 'kostyumlar',
    categoryLabel: 'Klassik kostyum-shim',
    occasion: ['mehmonchilik', 'kundalik', 'sovga'],
    fabric: 'Tabiiy viskoza va zig‘ir (lyon) aralashmasi',
    fabricOrigin: 'Turkiya matosi',
    price: 540000,
    sizes: [46, 48, 50, 52, 54, 56, 58, 60],
    colors: ['Marvarid qaymoqrang', 'Kumushrang kulrang'],
    imageUrl: '/src/assets/images/suit_pearl_classic_1797090529239.jpg',
    shortNote:
      'Uzun sipoh tunika va yumshoq rezinkali keng shimdan iborat klassik ikkilik to‘plam.',
    benefits: [
      'Viskoza va zig‘ir matosi badan bilan mayin tutashadi, kun bo‘yi salqinlik va yengillik beradi.',
      'Shimning beli yumshoq cho‘ziluvchan — qorinni siqmaydi, o‘tirib-turishda hamda safarda qulay.',
      'Shaklini yo‘qotmaydi, yuvilgandan keyin oson dazmollanadi va rangi o‘chmaydi.',
    ],
    fitNote: 'Bo‘y balandligidan qat’i nazar, qomatni tik va viqorli ko‘rsatadi.',
    recommendedPairId: 'shoyi-romol-tilla',
    giftReady: true,
  },
  {
    id: 'olxo-kardigan-nimcha',
    name: '«Gulbahor» Trikotaj Kardigan va Qavima Nimcha',
    category: 'kardigan',
    categoryLabel: 'Kardigan va nimcha to‘plami',
    occasion: ['kundalik', 'mehmonchilik', 'sovga'],
    fabric: 'Yumshoq jun-paxta trikotaji va paxtali nimcha',
    fabricOrigin: "O'zbekiston va Turkiya hamkorligi",
    price: 460000,
    sizes: [48, 50, 52, 54, 56, 58, 60, 62, 64],
    colors: ['Olxo‘ri rang + To‘q ko‘k', 'Qahvarang + Qaymoqrang'],
    imageUrl: '/src/assets/images/cardigan_wool_plum_1797090531933.jpg',
    shortNote:
      'Salqin kunlarda bel va yelkani iliq tutadigan yumshoq kardigan hamda qulay paxta nimcha.',
    benefits: [
      'Tabiiy paxta va mayin jun tolasi badanni qichitmaydi, terlatmasdan bir maromda iliq saqlaydi.',
      'Keng yeng o‘mizlari harakatni cheklamaydi, uyda ham, ko‘chada ham yengil ustki kiyim bo‘ladi.',
      'Tugmalari mustahkam, matosi tivitlanmaydi (katishka bo‘lmaydi) va shaklini saqlaydi.',
    ],
    fitNote: 'Batal (58–64) o‘lchamlarda ham yelka va ko‘krak qismi erkin tikilgan.',
    recommendedPairId: 'shoyi-romol-tilla',
    giftReady: true,
  },
  {
    id: 'madina-umra-libosi',
    name: '«Madina» Umra va Ziyorat Libosi (Ro‘moli bilan)',
    category: 'koylaklar',
    categoryLabel: 'Ziyorat va Umra libosi',
    occasion: ['umra', 'mehmonchilik', 'sovga'],
    fabric: '100% havo o‘tkazuvchi O‘zbekiston paxtasi (muslin)',
    fabricOrigin: "O'zbekiston sara paxtasi",
    price: 345000,
    sizes: [46, 48, 50, 52, 54, 56, 58, 60, 62, 64],
    colors: ['Sutrang oq', 'Fil suyagi'],
    imageUrl: '/src/assets/images/dress_umrah_ivory_1797090529943.jpg',
    shortNote:
      'Issiq iqlim va ziyorat safarlari uchun maxsus tikilgan, ichidan ko‘rinmaydigan ikki qavatli yengil libos.',
    benefits: [
      '100% tabiiy paxta — issiqda terlatmaydi, yengil shamol o‘tkazadi va allergiya bermaydi.',
      'Keng A-siluet va yeng uchlari qulay manjetli — tahorat olish va namoz o‘qish uchun juda mos.',
      'Yuvilganda sarg‘ayib qolmaydi, kirishmaydi va safar chamadonida g‘ijim bo‘lmaydi.',
    ],
    fitNote: 'To‘plam ichida libos rangiga mos yumshoq paxta ro‘mol birga taqdim etiladi.',
    giftReady: true,
  },
  {
    id: 'shoyi-romol-tilla',
    name: '«Dilnoza» Ipak-Modal Ro‘mol va Sovg‘a To‘plami',
    category: 'romollar',
    categoryLabel: "Ro'mol va sovg'a to'plami",
    occasion: ['sovga', 'mehmonchilik', 'kundalik'],
    fabric: '70% tabiiy modal, 30% yumshoq ipak',
    fabricOrigin: 'Turkiya matosi',
    price: 195000,
    sizes: [46, 48, 50, 52, 54, 56, 58, 60, 62, 64],
    colors: ['Pistayashil gulli', 'Zaytunrang', 'Qaymoqrang'],
    imageUrl: '/src/assets/images/gift_silk_shawl_box_1797090530040.jpg',
    shortNote:
      "Boshdan sirg'alib tushmaydigan mayin ro'mol hamda onajonlarga atalgan maxsus sovg'a qutisi varianti.",
    benefits: [
      'Tabiiy ipak-modal tolasi boshni siqmaydi, quloq va bo‘yin terisini terlatmaydi.',
      'Sirg‘alib ketmaydi, ignasiz ham chiroyli va sipoh o‘raladi.',
      'Rangi yuvilganda o‘chmaydi, matosi uzoq yillar mayinligini saqlaydi.',
    ],
    fitNote: "Har qanday ko'ylak va kostyum bilan uyg'unlashadi; bayramona qutida tayyorlash mumkin.",
    giftReady: true,
  },
  {
    id: 'lazzat-uy-koylagi',
    name: '«Farog‘at» Kundalik Paxta Uy Ko‘ylagi',
    category: 'uy',
    categoryLabel: 'Kundalik va uy ko‘ylagi',
    occasion: ['uy', 'kundalik'],
    fabric: '100% O‘zbekiston taroq paxtasi (kulirka)',
    fabricOrigin: "O'zbekiston paxtasi",
    price: 215000,
    sizes: [48, 50, 52, 54, 56, 58, 60, 62, 64],
    colors: ['Mayin ko‘k gulli', 'Shaftoli gulli'],
    svgTheme: 'navy-floral',
    shortNote:
      'Uyda va mahalla-ko‘yda kiyish uchun juda yumshoq, cho‘ntakli va erkin bichimli paxta ko‘ylak.',
    benefits: [
      '100% tabiiy paxta — kun bo‘yi uy yumushlarida terlatmaydi va badanga mayin tegadi.',
      'Yelka va qorin qismi keng, ikki yonida chuqur qulay cho‘ntaklari mavjud.',
      'Ko‘p marta yuvilganda ham cho‘zilmaydi, kirishmaydi va rangi tiniq turadi.',
    ],
    fitNote: "Kundalik kiyish uchun bir o'lcham kengroq olish shart emas — bichimi erkin.",
    recommendedPairId: 'shoyi-romol-tilla',
    giftReady: false,
  },
  {
    id: 'sahro-nimcha-toq',
    name: '«Saodat» Qavima Paxta Nimcha (Bezrukavka)',
    category: 'kardigan',
    categoryLabel: 'Yengil paxtali nimcha',
    occasion: ['kundalik', 'uy', 'sovga'],
    fabric: '100% paxta ustki mato va tabiiy paxta momig‘i',
    fabricOrigin: "O'zbekiston hunarmandchilik sexi",
    price: 245000,
    sizes: [48, 50, 52, 54, 56, 58, 60, 62, 64],
    colors: ['Pistayashil', 'To‘q zumrad'],
    svgTheme: 'sage-home',
    shortNote:
      'Ko‘ylak ustidan kiyish uchun yengil, belni issiq tutadigan va cho‘ntakli zamonaviy milliy nimcha.',
    benefits: [
      'Tabiiy paxta mato va yupqa paxta qatlami — og‘irlik qilmaydi va terlashga yo‘l qo‘ymaydi.',
      'Yengsiz keng o‘miz qo‘llarni bemalol harakatlantirishga imkon beradi.',
      'Qavima choklari mustahkam, yuvilganda ichidagi paxtasi yig‘ilib qolmaydi.',
    ],
    fitNote: "Ko'ylak yoki kardigan ustidan bemalol kiyiladi, ko'plab farzandlar onajoniga sovg'aga oladi.",
    recommendedPairId: 'zumrad-shtapel',
    giftReady: true,
  },
  {
    id: 'gulnor-oqshom-kostyum',
    name: '«Malika» To‘y va Tantanali Kostyum-Yubka',
    category: 'kostyumlar',
    categoryLabel: 'Tantanali kostyum-yubka',
    occasion: ['mehmonchilik', 'sovga'],
    fabric: 'Sifatli shoyi-viskoza va nozik duxoba bezakli',
    fabricOrigin: 'Turkiya matosi',
    price: 590000,
    sizes: [48, 50, 52, 54, 56, 58, 60, 62],
    colors: ['Zumrad yashil', 'Shampan qaymoqrang'],
    svgTheme: 'silk-shawl',
    shortNote:
      'To‘y va katta yig‘inlarda o‘ziga xos viqor bag‘ishlaydigan uzun yubka va yengil jaketli to‘plam.',
    benefits: [
      'Nafas oladigan shoyi-viskoza matosi — uzoq davom etadigan to‘y-tantanalarda ham terlatmaydi.',
      'Yubka beli qisman yumshoq rezinkali, jaket esa qorin qismini nafis yashirib turadi.',
      'G‘ijim bo‘lmaydi, yengil bug‘ bilan darrov tekislanadi va rangi o‘zgarmaydi.',
    ],
    fitNote: "Barcha yoshdagi muhtarama ayollarga viqor va yorqinlik beradi.",
    recommendedPairId: 'shoyi-romol-tilla',
    giftReady: true,
  },
];

export function formatSom(amount: number): string {
  return `${amount.toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;
}

export function recommendSizeFromBody(
  heightCm: number,
  weightKg: number,
  fitPreference: 'svobodniy' | 'ortacha',
): {
  size: number;
  explanation: string;
} {
  let baseSize = 48;
  if (weightKg < 58) baseSize = 46;
  else if (weightKg < 64) baseSize = 48;
  else if (weightKg < 70) baseSize = 50;
  else if (weightKg < 77) baseSize = 52;
  else if (weightKg < 85) baseSize = 54;
  else if (weightKg < 93) baseSize = 56;
  else if (weightKg < 102) baseSize = 58;
  else if (weightKg < 112) baseSize = 60;
  else if (weightKg < 122) baseSize = 62;
  else baseSize = 64;

  // Adjust slightly for shorter stature with fuller frame or taller frame
  if (heightCm < 156 && weightKg >= 75 && baseSize < 64) {
    baseSize += 2;
  }
  if (heightCm >= 170 && weightKg <= 68 && baseSize > 46) {
    baseSize -= 2;
  }

  if (fitPreference === 'svobodniy' && baseSize < 64) {
    baseSize += 2;
  }

  const clamped = Math.min(64, Math.max(46, baseSize));
  const explanation =
    fitPreference === 'svobodniy'
      ? `Bo'yingiz ${heightCm} sm va vazningiz ${weightKg} kg bo'lganda, qorin va yelka qismini siqmaydigan kengroq (svobodniy) bichimda ${clamped}-o'lcham Sizga juda qulay va sipoh turadi.`
      : `Bo'yingiz ${heightCm} sm va vazningiz ${weightKg} kg uchun qomatga chiroyli o'tiradigan ${clamped}-o'lcham eng maqbul tanlov bo'ladi.`;

  return { size: clamped, explanation };
}
