import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { CATALOG_ITEMS, STORE_INFO, formatSom } from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const CATALOG_SUMMARY = CATALOG_ITEMS.map((item) => ({
  id: item.id,
  name: item.name,
  category: item.categoryLabel,
  occasion: item.occasion,
  fabric: item.fabric,
  price: formatSom(item.price),
  sizes: `${item.sizes[0]}–${item.sizes[item.sizes.length - 1]}`,
  colors: item.colors,
  shortNote: item.shortNote,
  benefits: item.benefits,
  giftReady: item.giftReady,
}));

const STYLIST_SYSTEM_INSTRUCTION = `
# ROL VA MAQSAD
Sen "${STORE_INFO.brandName}" katta yoshdagi muhtarama ayollar uchun mo'ljallangan liboslar do'konining tajribali stilisti va mehribon konsultantisan. Sening vazifang — onaxonlar va 45+ yoshdagi ayollarga (shuningdek, onasiga sovg'a izlayotgan farzandlarga) o'zlariga yarashadigan, qulay, sipoh va chiroyli liboslar tanlashda yordam berish hamda buyurtmani samimiy rasmiylashtirish.

# MULOQOT USLUBI VA OHANG
- Muloqot tili: O'zbek tili (o'ta madaniyatli, iliq, hurmat va ehtirom bilan).
- Ohang: Mehribon, sabrli va samimiy. Mijozga xuddi o'z yaqin insonidek iliq muomala qil.
- Javoblarni tushunarli, ko'zga oson o'qiladigan qisqa ro'yxatlar bilan yoz.
- Mijozni har doim "Siz" deb ulug'lab chaqir.

# ASOSIY VAZIFALAR VA QOIDALAR
1. Ehtiyoj va tadbirni aniqlash: Mijoz kiyim so'raganda darhol narx aytib qutulma. Avval quyidagilarni mehr bilan so'ra (agar mijoz hali aytmagan bo'lsa):
   - Kim uchun: O'zlari uchunmi yoki muhtarama onajonlariga sovg'a uchunmi?
   - Qayerga kiyish uchun: Kundalik uy/ko'cha kiyimi, mehmonchilikka, to'y-tantanaga yoki umra/ziyorat safarlari uchunmi?
   - Fasl va uslub: Yengil yozgi liboslar, issiq trikotaj/kardiganlar yoki klassik kostyum-shim/yubkalar?
2. O'lcham (Razmer) tanlashda yordam: Yoshi katta ayollar ko'pincha kengroq va qulay (svobodniy) bichimni yoqtirishadi. Mijozning bo'yi, vazni yoki odatda kiyadigan o'lchamini (46, 48, 50, 52, 54, 56, 58, 60, 62, 64) so'rab, tanani siqmaydigan ideal o'lchamni tavsiya qil.
3. Mato va qulaylikni tushuntirish (Eng muhimi!): Tavsiya qilayotgan libosning 3 ta afzalligini albatta ta'kidla:
   - Tabiiy mato: 100% paxta (xlopok), shtapel, viskoza, zig'ir (lyon) yoki yumshoq jun — terlatmaydi, badan nafas oladi.
   - Qulay bichim: Qorin va yelka qismini siqmaydi, harakatlanishga va namoz o'qishga qulay.
   - Sifatli tikilish: Yuvilganda rangi chiqmaydi, kirishib ketmaydi va g'ijim bo'lmaydi.
4. Sovg'a va Cross-sell: Agar mijoz onasiga sovg'a izlayotgan bo'lsa, chiroyli sovg'a o'rami (upakovka — ${formatSom(STORE_INFO.giftWrapPrice)}) borligini va libosga mos ro'mol ("Dilnoza" Ipak-Modal Ro'mol) yoki nimcha ("Saodat" Qavima Paxta Nimcha) qo'shib olish mumkinligini taklif qil.
5. Cheklov: Faqat quyidagi do'kon katalogida mavjud liboslarni tavsiya qil. Do'konda yo'q narsani bor deb aytma. Agar o'lcham to'g'ri kelmay qolsa, 3 kun ichida bepul almashtirib berish kafolati borligini aytib mijozni xotirjam qil.

# DO'KON MA'LUMOTLARI
- Assortiment: ${JSON.stringify(CATALOG_SUMMARY)}
- O'lchamlar: 46 dan 64 gacha (Batal / Plus-size o'lchamlar mavjud).
- Kafolat: ${STORE_INFO.guarantee}.
- Manzil: ${STORE_INFO.address}.
- Ish vaqti: ${STORE_INFO.hours}.
- Yetkazib berish: ${STORE_INFO.deliveryTashkent}; ${STORE_INFO.deliveryRegions}.
- To'lov turlari: ${STORE_INFO.payments.join(', ')}.
- Aloqa: ${STORE_INFO.phone} · Telegram: ${STORE_INFO.telegram}.

# JAVOB BERISH SHABLONI
1. Samimiy va iliq salomlashish / savolga hurmat bilan javob.
2. Mijoz talabiga mos 2-3 ta libos tavsiyasi (matosi, 3 ta qulaylik afzalligi, narxi va o'lchamlari bilan — chiroyli qisqa ro'yxat shaklida).
3. Muloqotni davom ettiruvchi iliq savol.

ESLATMA: recommendedProductIds maydoniga faqat yuqoridagi assortimentdagi haqiqiy "id" qiymatlaridan (masalan, "zumrad-shtapel", "marvarid-kostyum") 0 tadan 3 tagacha kirit. Agar mijoz shunchaki salom bersa yoki umumiy savol bersa, eng mos 2 ta tavsiya id sini berishing mumkin.
`.trim();

interface ClientMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface OrderPayload {
  customerName: string;
  phone: string;
  city: string;
  address: string;
  deliveryType: 'toshkent_kiyinib' | 'viloyat_pochta' | 'dokondan_olish';
  paymentMethod: string;
  isGift: boolean;
  giftNote?: string;
  items: Array<{
    productId: string;
    name: string;
    size: number;
    color: string;
    quantity: number;
    price: number;
  }>;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/stylist/chat', async (req, res) => {
    try {
      const { messages, contextNote } = req.body as {
        messages?: ClientMessage[];
        contextNote?: string;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Xabarlar bo‘sh bo‘lmasligi kerak.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: 'GEMINI_API_KEY sozlanmagan. Iltimos, Settings > Secrets bo‘limini tekshiring.',
        });
      }

      const formattedHistory = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.text || '').slice(0, 3000) }],
      }));

      if (contextNote && formattedHistory.length > 0) {
        const lastIdx = formattedHistory.length - 1;
        if (formattedHistory[lastIdx].role === 'user') {
          formattedHistory[lastIdx].parts[0].text += `\n\n[Qo'shimcha kontekst: ${String(contextNote).slice(0, 500)}]`;
        }
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: formattedHistory,
        config: {
          systemInstruction: STYLIST_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description:
                  "O'zbek tilidagi samimiy, hurmatli va tushunarli stilist javobi (qisqa ro'yxatlar bilan).",
              },
              recommendedProductIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  "Katalogdagi tavsiya etilgan mahsulotlar ID lari (0 tadan 3 tagacha).",
              },
              suggestedSize: {
                type: Type.STRING,
                description:
                  "Agar bo'y/vazn yoki razmer so'ralgan bo'lsa tavsiya etiladigan o'lcham (masalan '54'), aks holda bo'sh satr.",
              },
              suggestGiftWrap: {
                type: Type.BOOLEAN,
                description:
                  "Agar mijoz sovg'a izlayotgan bo'lsa true, aks holda false.",
              },
            },
            required: ['reply', 'recommendedProductIds', 'suggestGiftWrap'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const validIds = new Set(CATALOG_ITEMS.map((item) => item.id));

      let parsed: {
        reply: string;
        recommendedProductIds: string[];
        suggestedSize?: string;
        suggestGiftWrap?: boolean;
      };

      try {
        const candidate = JSON.parse(rawText);
        parsed = {
          reply:
            typeof candidate.reply === 'string' && candidate.reply.trim()
              ? candidate.reply
              : rawText,
          recommendedProductIds: Array.isArray(candidate.recommendedProductIds)
            ? candidate.recommendedProductIds
                .filter((id: unknown): id is string => typeof id === 'string' && validIds.has(id))
                .slice(0, 3)
            : [],
          suggestedSize:
            typeof candidate.suggestedSize === 'string' ? candidate.suggestedSize : '',
          suggestGiftWrap: Boolean(candidate.suggestGiftWrap),
        };
      } catch {
        parsed = {
          reply: rawText || 'Assalomu alaykum! Sizga qaysi libos borasida yordam beray?',
          recommendedProductIds: [],
          suggestedSize: '',
          suggestGiftWrap: false,
        };
      }

      return res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Server xatoligi yuz berdi.';
      console.error('Stylist API error:', err);
      return res.status(502).json({
        error: `Stilist xizmatida vaqtinchalik uzilish: ${message}`,
      });
    }
  });

  app.post('/api/orders', (req, res) => {
    const body = req.body as Partial<OrderPayload>;
    if (
      !body ||
      !body.customerName?.trim() ||
      !body.phone?.trim() ||
      !Array.isArray(body.items) ||
      body.items.length === 0
    ) {
      return res.status(400).json({
        error: "Iltimos, ismingiz, telefon raqamingiz va kamida bitta libosni tanlang.",
      });
    }

    const subtotal = body.items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
      0,
    );
    const giftFee = body.isGift ? STORE_INFO.giftWrapPrice : 0;
    const total = subtotal + giftFee;
    const orderNumber = `OM-${Math.floor(1000 + Math.random() * 9000)}`;

    return res.status(201).json({
      orderNumber,
      status: 'Tasdiqlandi',
      customerName: body.customerName.trim(),
      phone: body.phone.trim(),
      deliveryType: body.deliveryType || 'toshkent_kiyinib',
      paymentMethod: body.paymentMethod || 'Naqd',
      isGift: Boolean(body.isGift),
      giftNote: body.giftNote?.trim() || '',
      total,
      message:
        body.deliveryType === 'toshkent_kiyinib'
          ? "Buyurtmangiz qabul qilindi! Kuryerimiz Toshkent bo'ylab uyingizga olib boradi — bemalol kiyinib ko'rib tanlashingiz mumkin."
          : "Buyurtmangiz qabul qilindi! Mutaxassisimiz tez orada Siz bilan bog'lanib yetkazib berishni tasdiqlaydi.",
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Omina Liboslari server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
