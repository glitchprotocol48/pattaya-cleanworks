import React, { useMemo, useState } from "react";

const dict = {
  ru: {
    brand: "Pattaya CleanWorks",
    tagline: "Выездная химчистка мебели и матрасов",
    sub: "Chon Buri • Без предоплаты • Чисто, быстро, безопасно",
    cta: "Оставить заявку",
    ctaSecondary: "Написать в LINE",
    phone: "Позвонить",
    heroBadges: ["Безопасные средства", "Сушка за 2–4 часа", "Гарантия результата"],
    servicesTitle: "Услуги",
    services: [
      { name: "Диваны", desc: "Удаление пятен, запахов, глубокая экстракция", price: "от 1 200฿" },
      { name: "Матрасы", desc: "Антисептик + экстракция по всей площади", price: "от 1 500฿" },
      { name: "Ковры", desc: "Выездная чистка без вывоза", price: "от 100฿/м²" },
      { name: "Кресла / стулья", desc: "Ткань, кожа, велюр", price: "от 300฿" },
      { name: "Автосалон", desc: "Сиденья, пол, потолок, удаление запахов", price: "от 1 800฿" },
    ],
    howTitle: "Как это работает",
    how: [
      { t: "Заявка", d: "Вы оставляете контакты — мы перезваниваем в 5–10 минут" },
      { t: "Оценка", d: "Фиксируем стоимость по фото, согласуем время" },
      { t: "Выезд", d: "Приезжаем вовремя со всем оборудованием" },
      { t: "Чистка", d: "60–120 минут, без запаха и лишней влаги" },
    ],
    priceTitle: "Примеры цен",
    priceNote: "Окончательная цена зависит от размера и состояния. Точный расчёт — по фото в LINE.",
    areaTitle: "Зона выезда",
    areaText: "Chon Buri: Pattaya, Naklua, Wongamat, Pratumnak, Jomtien, Huai Yai, Na Jomtien, East Pattaya.",
    reviewsTitle: "Отзывы клиентов",
    faqTitle: "FAQ",
    faq: [
      { q: "Сколько сохнет?", a: "Обычно 2–4 часа при нормальной вентиляции." },
      { q: "Какие средства используете?", a: "Профессиональная химия для деликатных тканей, гипоаллергенная." },
      { q: "Нужна ли предоплата?", a: "Нет, оплата после работы — наличные / PromptPay / банковский перевод." },
    ],
    contactTitle: "Оставить заявку",
    contactSub: "Ответим в течение 10 минут (08:00–20:00)",
    fields: { name: "Имя", phone: "Телефон / LINE", address: "Район", service: "Услуга", comment: "Комментарий" },
    send: "Отправить",
    footer: "© " + new Date().getFullYear() + " Pattaya CleanWorks — выездная химчистка",
  },
  en: {
    brand: "Pattaya CleanWorks",
    tagline: "Mobile upholstery & mattress cleaning",
    sub: "Chon Buri • No prepayment • Fast & safe",
    cta: "Book now",
    ctaSecondary: "Chat on LINE",
    phone: "Call",
    heroBadges: ["Safe detergents", "Dry in 2–4h", "Result guaranteed"],
    servicesTitle: "Services",
    services: [
      { name: "Sofas", desc: "Stain & odor removal, deep extraction", price: "from 1,200฿" },
      { name: "Mattresses", desc: "Antiseptic + full-area extraction", price: "from 1,500฿" },
      { name: "Carpets", desc: "On-site cleaning, no pickup", price: "from 100฿/m²" },
      { name: "Chairs", desc: "Fabric, leather, velvet", price: "from 300฿" },
      { name: "Car interior", desc: "Seats, floor, headliner; odor removal", price: "from 1,800฿" },
    ],
    howTitle: "How it works",
    how: [
      { t: "Request", d: "Leave contacts — we call back in 5–10 minutes" },
      { t: "Quote", d: "Fixed price by photos, schedule time" },
      { t: "Arrival", d: "We arrive on time with all equipment" },
      { t: "Cleaning", d: "60–120 minutes, no harsh smell or excess moisture" },
    ],
    priceTitle: "Sample prices",
    priceNote: "Final price depends on size & condition. Exact quote via LINE by photos.",
    areaTitle: "Service area",
    areaText: "Chon Buri: Pattaya, Naklua, Wongamat, Pratumnak, Jomtien, Huai Yai, Na Jomtien, East Pattaya.",
    reviewsTitle: "Customer reviews",
    faqTitle: "FAQ",
    faq: [
      { q: "How long to dry?", a: "Usually 2–4 hours with proper ventilation." },
      { q: "What chemicals?", a: "Pro detergents for delicate textiles, hypoallergenic." },
      { q: "Prepayment?", a: "No. Pay after service — cash / PromptPay / bank transfer." },
    ],
    contactTitle: "Book now",
    contactSub: "We reply within 10 minutes (08:00–20:00)",
    fields: { name: "Name", phone: "Phone / LINE", address: "Area", service: "Service", comment: "Comment" },
    send: "Send",
    footer: "© " + new Date().getFullYear() + " Pattaya CleanWorks — mobile cleaning",
  },
  th: {
    brand: "Pattaya CleanWorks",
    tagline: "บริการทำความสะอาดถึงที่ — โซฟา / ที่นอน",
    sub: "ชลบุรี • ไม่ต้องมัดจำ • สะอาด ปลอดภัย รวดเร็ว",
    cta: "จองบริการ",
    ctaSecondary: "แชท LINE",
    phone: "โทร",
    heroBadges: ["น้ำยาปลอดภัย", "แห้งใน 2–4 ชม.", "รับประกันผล"],
    servicesTitle: "บริการ",
    services: [
      { name: "โซฟา", desc: "ขจัดคราบและกลิ่น ดูดลึก", price: "เริ่ม 1,200฿" },
      { name: "ที่นอน", desc: "ฆ่าเชื้อ + ดูดลึกเต็มพื้นที่", price: "เริ่ม 1,500฿" },
      { name: "พรม", desc: "ทำความสะอาดหน้างาน ไม่ต้องยกไป", price: "เริ่ม 100฿/ตร.ม." },
      { name: "เก้าอี้", desc: "ผ้า หนัง กำมะหยี่", price: "เริ่ม 300฿" },
      { name: "ภายในรถ", desc: "ซักเบาะ พรม เพดาน กำจัดกลิ่น", price: "เริ่ม 1,800฿" },
    ],
    howTitle: "ขั้นตอนบริการ",
    how: [
      { t: "นัดหมาย", d: "ฝากเบอร์ไว้ เราโทรกลับใน 5–10 นาที" },
      { t: "ประเมินราคา", d: "คงที่จากรูปภาพ และนัดเวลา" },
      { t: "ไปหน้างาน", d: "ถึงตรงเวลา พร้อมอุปกรณ์ครบ" },
      { t: "ทำความสะอาด", d: "60–120 นาที ไม่มีกลิ่นฉุน" },
    ],
    priceTitle: "ตัวอย่างราคา",
    priceNote: "ราคาจริงขึ้นกับขนาดและสภาพ แจ้งราคาที่แน่นอนทาง LINE จากรูปถ่าย",
    areaTitle: "พื้นที่ให้บริการ",
    areaText: "ชลบุรี: พัทยา นาเกลือ วงศ์อมาตย์ พระตำหนัก จอมเทียน ห้วยใหญ่ นาจอมเทียน อีสต์พัทยา",
    reviewsTitle: "รีวิวลูกค้า",
    faqTitle: "คำถามที่พบบ่อย",
    faq: [
      { q: "แห้งกี่ชั่วโมง?", a: "โดยทั่วไป 2–4 ชม. หากถ่ายเทอากาศดี" },
      { q: "ใช้น้ำยาอะไร?", a: "เกรดมืออาชีพ ปลอดภัยต่อผิวแพ้ง่าย" },
      { q: "ต้องโอนมัดจำไหม?", a: "ไม่ต้อง ชำระหลังเสร็จงาน — เงินสด/พร้อมเพย์/โอนธนาคาร" },
    ],
    contactTitle: "จองบริการ",
    contactSub: "ตอบกลับภายใน 10 นาที (08:00–20:00)",
    fields: { name: "ชื่อ", phone: "โทร/LINE", address: "โซน", service: "บริการ", comment: "หมายเหตุ" },
    send: "ส่ง",
    footer: "© " + new Date().getFullYear() + " Pattaya CleanWorks — บริการทำความสะอาดถึงที่",
  },
};

const LINE_ID = "@pur.tov";
const LINE_OA_URL = "https://line.me/R/ti/p/%40pur.tov";
const PHONE_THAI = "+66926940880";
const WA_INTL = "79992229001";
const HOURS = "08:00–20:00";

function encodeMsg(obj) {
  const text = Object.entries(obj)
    .filter(([, v]) => v && String(v).trim() !== '')
    .map(([k, v]) => `${k}: ${String(v).trim()}`)
    .join('\n');
  return encodeURIComponent(text);
}

export default function App() {
  const [lang, setLang] = useState("ru");
  const t = useMemo(() => dict[lang], [lang]);
  const [form, setForm] = useState({ name: "", phone: "", address: "", service: "", comment: "" });
  const handle = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  function handleSubmit(e) {
    e.preventDefault();
    const message = encodeMsg({
      Name: form.name,
      Contact: form.phone,
      Area: form.address,
      Service: form.service,
      Comment: form.comment,
    });
    const lineUrl = `https://line.me/R/oaMessage/%40${LINE_ID.replace('@','')}?/${message}`;
    const waUrl = `https://wa.me/${WA_INTL}?text=${message}`;
    window.open(lineUrl, "_blank");
    setTimeout(() => window.open(waUrl, "_blank"), 400);
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-neutral-900 text-white grid place-items-center font-bold">CW</div>
            <div className="font-semibold">{t.brand}</div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => setLang("ru")} className={`px-2 py-1 rounded ${"ru"===lang?"bg-neutral-900 text-white":"hover:bg-neutral-100"}`}>RU</button>
            <button onClick={() => setLang("en")} className={`px-2 py-1 rounded ${"en"===lang?"bg-neutral-900 text-white":"hover:bg-neutral-100"}`}>EN</button>
            <button onClick={() => setLang("th")} className={`px-2 py-1 rounded ${"th"===lang?"bg-neutral-900 text-white":"hover:bg-neutral-100"}`}>TH</button>
            <a href={`tel:${PHONE_THAI}`} className="ml-3 hidden sm:inline-flex items-center rounded-xl border px-3 py-1.5 hover:bg-neutral-50">{t.phone}</a>
            <a href="#contact" className="inline-flex items-center rounded-xl bg-neutral-900 text-white px-3 py-1.5">{t.cta}</a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{t.tagline}</h1>
          <p className="mt-4 text-neutral-600 text-lg">{t.sub}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {t.heroBadges.map((b, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-white border text-sm">{b}</span>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <a href="#contact" className="rounded-2xl bg-neutral-900 text-white px-5 py-3 font-medium">{t.cta}</a>
            <a href={LINE_OA_URL} className="rounded-2xl border px-5 py-3 font-medium">{t.ctaSecondary}</a>
          </div>
          <div className="mt-6 text-sm text-neutral-500">Работаем ежедневно {HOURS}</div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] w-full rounded-3xl bg-gradient-to-br from-neutral-200 to-neutral-100 grid place-items-center text-neutral-500 border">
            <div className="text-center p-6">
              <div className="text-6xl">🧽</div>
              <div className="mt-2 font-medium">On-site deep cleaning</div>
              <div className="text-sm">Professional extractor • Hypoallergenic chemistry</div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white border-y">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl sm:text-3xl font-bold">{t.servicesTitle}</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.services.map((s, i) => (
              <div key={i} className="rounded-2xl border bg-white p-4 hover:shadow-sm transition">
                <div className="text-lg font-semibold">{s.name}</div>
                <div className="text-sm text-neutral-600 mt-1">{s.desc}</div>
                <div className="mt-3 font-semibold">{s.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold">{t.howTitle}</h2>
        <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.how.map((s, i) => (
            <li key={i} className="rounded-2xl border bg-white p-4">
              <div className="text-sm font-semibold text-neutral-500">0{i+1}</div>
              <div className="mt-1 font-semibold">{s.t}</div>
              <div className="text-sm text-neutral-600 mt-1">{s.d}</div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 -mt-6">
        <div className="text-sm text-neutral-500">{t.priceNote}</div>
      </section>

      <section className="bg-white border-y">
        <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 rounded-2xl border aspect-[16/9] bg-neutral-100 grid place-items-center text-neutral-500">
            <div>Map placeholder — embed Google Map or service area image</div>
          </div>
          <div>
            <h3 className="text-xl font-bold">{t.areaTitle}</h3>
            <p className="mt-2 text-neutral-600">{t.areaText}</p>
            <ul className="mt-4 text-sm text-neutral-600 list-disc pl-5 space-y-1">
              <li>Выезд в день обращения при наличии окна</li>
              <li>Без скрытых доплат — фиксируем цену заранее</li>
              <li>Работаем с частными клиентами и отелями</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">{t.contactTitle}</h2>
            <p className="mt-2 text-neutral-600">{t.contactSub}</p>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-3">
              <label className="sr-only" htmlFor="name">{t.fields.name}</label>
              <input id="name" required value={form.name} onChange={(e)=>handle('name', e.target.value)} placeholder={t.fields.name} className="rounded-xl border px-3 py-2"/>
              <label className="sr-only" htmlFor="phone">{t.fields.phone}</label>
              <input id="phone" required value={form.phone} onChange={(e)=>handle('phone', e.target.value)} placeholder={t.fields.phone} className="rounded-xl border px-3 py-2"/>
              <label className="sr-only" htmlFor="address">{t.fields.address}</label>
              <input id="address" value={form.address} onChange={(e)=>handle('address', e.target.value)} placeholder={t.fields.address} className="rounded-xl border px-3 py-2"/>
              <label className="sr-only" htmlFor="service">{t.fields.service}</label>
              <input id="service" value={form.service} onChange={(e)=>handle('service', e.target.value)} placeholder={t.fields.service} className="rounded-xl border px-3 py-2"/>
              <label className="sr-only" htmlFor="comment">{t.fields.comment}</label>
              <textarea id="comment" value={form.comment} onChange={(e)=>handle('comment', e.target.value)} placeholder={t.fields.comment} className="rounded-xl border px-3 py-2 min-h-[100px]"/>
              <button className="rounded-2xl bg-neutral-900 text-white px-5 py-3 font-medium w-full sm:w-auto">{t.send}</button>
            </form>
            <div className="mt-4 flex gap-3">
              <a href={`tel:${PHONE_THAI}`} className="rounded-xl border px-4 py-2">{t.phone}</a>
              <a href={LINE_OA_URL} className="rounded-xl border px-4 py-2">LINE</a>
              <a href={`https://wa.me/${WA_INTL}`} className="rounded-xl border px-4 py-2">WhatsApp</a>
            </div>
          </div>
          <div className="rounded-2xl border bg-white p-5">
            <div className="text-sm text-neutral-500">SEO & бизнес-инфо:</div>
            <ul className="mt-3 text-sm space-y-1">
              <li><span className="font-semibold">Company:</span> Pattaya CleanWorks</li>
              <li><span className="font-semibold">Hours:</span> {HOURS}, daily</li>
              <li><span className="font-semibold">Phone:</span> {PHONE_THAI}</li>
              <li><span className="font-semibold">LINE:</span> {LINE_ID}</li>
              <li><span className="font-semibold">Languages:</span> RU / EN / TH</li>
              <li><span className="font-semibold">Payments:</span> Cash, PromptPay, Bank transfer</li>
            </ul>
            <div className="mt-5 text-xs text-neutral-500">Schema.org JSON-LD и пиксели можно добавить позже.</div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm text-neutral-600">{t.footer}</div>
          <div className="text-sm text-neutral-500">Политика • Оферта • Cookies</div>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 flex flex-col gap-2">
        <a href={LINE_OA_URL} className="rounded-full shadow-lg border bg-white px-4 py-2">LINE</a>
        <a href={`https://wa.me/${WA_INTL}`} className="rounded-full shadow-lg border bg-white px-4 py-2">WA</a>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: dict[lang].brand,
            telephone: PHONE_THAI,
            areaServed: "Pattaya, Thailand",
            url: "https://example.com",
            sameAs: [LINE_OA_URL],
            openingHours: "Mo-Su 08:00-20:00",
            priceRange: "฿฿",
            serviceType: "Mobile upholstery cleaning"
          }),
        }}
      />
    </div>
  );
}
