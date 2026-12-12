import { Check } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CLIENT_STORIES, DRESSES } from '../data/dresses';

export interface FittingBooking {
  id: string;
  name: string;
  phone: string;
  dressModel: string;
  date: string;
  notes: string;
}

interface AtelierSectionProps {
  preselectedModel?: string;
  bookings: FittingBooking[];
  onCreateBooking: (booking: Omit<FittingBooking, 'id'>) => FittingBooking;
}

export function AtelierSection({
  preselectedModel,
  bookings,
  onCreateBooking,
}: AtelierSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [dressModel, setDressModel] = useState(preselectedModel || DRESSES[0].name);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<FittingBooking | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (preselectedModel) {
      setDressModel(preselectedModel);
    }
  }, [preselectedModel]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 9 || !date) {
      setFormError("Iltimos, ism, telefon raqami va tashrif sanasini kiriting.");
      return;
    }

    setFormError('');
    const created = onCreateBooking({
      name: name.trim(),
      phone: phone.trim(),
      dressModel,
      date,
      notes: notes.trim(),
    });
    setSubmittedBooking(created);
    setName('');
    setPhone('+998 ');
    setNotes('');
  };

  return (
    <section id="atelye" className="border-t border-[#E5E2DC] bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Craftsmanship & Client Proof */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#114B3F] uppercase">
              Atelye falsafasi
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#161616] md:text-4xl text-balance">
              Har bir libos — o‘lchovingiz va qadamingizga moslangan hunarmandlik
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4844]">
              Umida Liboslari ustaxonasida tayyor shablonlardan voz kechib, har bir mijozning
              qomat xususiyatiga qarab alohida andoza chizamiz. Marg‘ilon ipakchilari bilan
              bevosita hamkorlik matolarning tabiiy nafas olishini va ranglarining uzoq yillar
              saqlanishini ta’minlaydi.
            </p>

            {/* 3-step editorial process */}
            <div className="mt-8 space-y-5 border-t border-[#E5E2DC] pt-7">
              <div>
                <h3 className="text-sm font-semibold text-[#161616]">
                  01. Mato va rang tanlovi
                </h3>
                <p className="mt-1 text-sm text-[#59554E]">
                  Adras, shoyi, krep-ipak va baxmal namunalaridan mavsum va marosimga mosini tanlaysiz.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#161616]">
                  02. Aniq o‘lchov va birinchi kiyib ko‘rish
                </h3>
                <p className="mt-1 text-sm text-[#59554E]">
                  Usta tikuvchimiz yelka, bel va etak muvozanatini shaxsan moslashtiradi.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#161616]">
                  03. Qo‘l mehnati bilan yakuniy bezak
                </h3>
                <p className="mt-1 text-sm text-[#59554E]">
                  Kashta, zardo‘zi hoshiya va ichki astarlar toza choklar bilan tugallanadi.
                </p>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E5E2DC] pt-8 sm:grid-cols-2">
              {CLIENT_STORIES.map((story) => (
                <blockquote key={story.name} className="space-y-2.5">
                  <p className="text-sm leading-relaxed text-[#383633]">“{story.quote}”</p>
                  <footer className="text-xs text-[#6A655D]">
                    <span className="font-semibold text-[#161616]">{story.name}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{story.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Right: Individual Fitting & Custom Order Form */}
          <div id="individual" className="lg:col-span-6">
            <div className="border border-[#E5E2DC] bg-[#F9F8F6] p-6 md:p-8">
              <p className="text-xs font-medium tracking-wider text-[#114B3F] uppercase">
                Individual tikish
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#161616]">
                Atelyega o‘lchovga yozilish
              </h3>
              <p className="mt-1.5 text-sm text-[#59554E]">
                Shaxsiy o‘lchov asosida libos tikish yoki tayyor modelni moslashtirish uchun qulay vaqtni belgilang.
              </p>

              {submittedBooking && (
                <div className="mt-5 flex items-start gap-3 border border-[#114B3F]/30 bg-[#114B3F]/5 p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#114B3F]" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-[#161616]">
                    <p className="font-semibold">
                      Yozuv #{submittedBooking.id} tasdiqlandi — {submittedBooking.date}
                    </p>
                    <p className="mt-0.5 text-[#4A4844]">
                      {submittedBooking.dressModel} bo‘yicha maslahat uchun sizga qo‘ng‘iroq qilamiz.
                    </p>
                  </div>
                </div>
              )}

              {formError && (
                <p className="mt-4 border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                  {formError}
                </p>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fit-name" className="block text-xs font-medium text-[#161616]">
                      Ismingiz
                    </label>
                    <input
                      id="fit-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ismingiz"
                      className="mt-1.5 h-11 w-full border border-[#D8D4CC] bg-white px-3.5 text-sm text-[#161616] placeholder:text-[#99938A] focus:border-[#114B3F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fit-phone" className="block text-xs font-medium text-[#161616]">
                      Telefon raqami
                    </label>
                    <input
                      id="fit-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="mt-1.5 h-11 w-full border border-[#D8D4CC] bg-white px-3.5 text-sm tabular-nums text-[#161616] focus:border-[#114B3F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fit-model" className="block text-xs font-medium text-[#161616]">
                      Qiziqtirgan fason
                    </label>
                    <select
                      id="fit-model"
                      value={dressModel}
                      onChange={(e) => setDressModel(e.target.value)}
                      className="mt-1.5 h-11 w-full border border-[#D8D4CC] bg-white px-3 text-sm text-[#161616] focus:border-[#114B3F] focus:outline-none"
                    >
                      {DRESSES.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                      <option value="Maxsus mualliflik eskizi">Maxsus mualliflik eskizi</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="fit-date" className="block text-xs font-medium text-[#161616]">
                      Qulay sana
                    </label>
                    <input
                      id="fit-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 h-11 w-full border border-[#D8D4CC] bg-white px-3.5 text-sm tabular-nums text-[#161616] focus:border-[#114B3F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="fit-notes" className="block text-xs font-medium text-[#161616]">
                    Qo‘shimcha istaklar (ixtiyoriy)
                  </label>
                  <textarea
                    id="fit-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mato rangi, yeng uzunligi yoki marosim sanasi haqida yozing"
                    className="mt-1.5 w-full border border-[#D8D4CC] bg-white p-3.5 text-sm text-[#161616] placeholder:text-[#99938A] focus:border-[#114B3F] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 w-full bg-[#114B3F] text-sm font-medium text-white transition-colors hover:bg-[#0C382F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#114B3F]"
                >
                  Uchrashuv belgilash
                </button>
              </form>

              {bookings.length > 0 && (
                <div className="mt-6 border-t border-[#E5E2DC] pt-5">
                  <p className="text-xs font-medium text-[#6A655D]">
                    Sizning faol yozuvlaringiz ({bookings.length})
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {bookings.slice(0, 3).map((b) => (
                      <li
                        key={b.id}
                        className="flex items-center justify-between gap-4 border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-medium text-[#161616] truncate block">
                            {b.dressModel}
                          </span>
                          <span className="text-[#6A655D]">#{b.id}</span>
                        </div>
                        <span className="shrink-0 tabular-nums font-medium text-[#114B3F]">
                          {b.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
