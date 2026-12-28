import { useState } from "react";
import { CalendarDays, CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { btn } from "./Button";
import {
  MAPS_URL,
  SITE,
  TEL_HREF,
  buildWhatsAppBookingUrl,
  whatsappHrefFor,
} from "@/data/site";
import { useBatch } from "@/context/BatchContext";
import { normalisePhone, saveLead, validateLead } from "@/lib/leads";

export function AdmissionSection() {
  const batch = useBatch();
  const classBnFull = `${batch.bnClass} (${batch.versionEn}) ${batch.subjectBn}`;
  const waGeneralHref = whatsappHrefFor(classBnFull);
  const purposes = [
    `ফ্রি ক্লাসে অংশ নিতে (${batch.freeClass.dateBn}, ${batch.freeClass.timeBn})`,
    "অফলাইন ব্যাচে সরাসরি ভর্তি হতে",
    "ব্যাচ সম্পর্কে বিস্তারিত জানতে",
  ];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState(purposes[0]);
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const issue = validateLead(name, phone);
    if (issue) {
      setError(issue);
      setSentUrl(null);
      return;
    }
    const cleanPhone = normalisePhone(phone);
    saveLead({
      name: name.trim(),
      phone: cleanPhone,
      resourceKey: `${batch.id}-offline-batch-seat-request`,
      resourceLabel: purpose,
      at: new Date().toISOString(),
    });
    const url = buildWhatsAppBookingUrl(name.trim(), cleanPhone, purpose, classBnFull);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="admission" className="relative overflow-hidden border-t border-copper/10 bg-petrol-deep py-14 sm:py-20">
      <div className="pointer-events-none hidden sm:block absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 rounded-full bg-copper/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="font-bn inline-flex items-center rounded-xl bg-gradient-to-b from-poster-orange-light to-poster-orange px-3.5 py-1 text-sm font-bold text-[#171009]">
            {batch.statusBn}
          </span>
          <h2 className="font-bn mt-4 text-[26px] font-bold leading-snug text-cream sm:text-4xl">
            ভর্তি ও ফ্রি ক্লাসের তথ্য
          </h2>
          <p className="font-bn mt-2.5 text-[15px] leading-relaxed text-cream/70 sm:text-base">
            অফলাইন ব্যাচে ভর্তি হওয়ার আগে {batch.freeClass.dateBn} তারিখের ফ্রি ক্লাসে এসে নিজে ক্লাস
            অভিজ্ঞতা নিতে পারেন।
          </p>
        </Reveal>

        <div className="mt-9 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <div className="card-cream rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-[#9c5133]">
                  <CalendarDays size={19} />
                  <span className="font-bn text-sm font-bold">ক্যাম্পাসে ফ্রি ক্লাস</span>
                </div>

                <div className="font-bn mt-3 text-[38px] font-bold leading-tight text-inkdark sm:text-[42px]">
                  {batch.freeClass.dateBn}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="font-bn rounded-lg bg-[#d99471]/25 px-3 py-1 text-[14px] font-bold text-inkdark">
                    {batch.freeClass.dayBn}
                  </span>
                  <span className="font-bn rounded-lg bg-[#d99471]/25 px-3 py-1 text-[14px] font-bold text-inkdark">
                    {batch.freeClass.timeBn}
                  </span>
                </div>

                <p className="font-bn mt-4 text-[13.5px] leading-relaxed text-inkdark/65">
                  ক্লাসটি আমাদের বগুড়ার ঠিকানায় (অফলাইনে) অনুষ্ঠিত হবে। সিট বুক করতে আগেভাগেই কল করুন।
                </p>

                <div className="mt-5 border-t border-inkdark/12 pt-5">
                  <div className="font-bn flex items-center gap-2 text-xs font-bold text-[#9c5133]">
                    <Clock size={14} /> নিয়মিত ব্যাচের সময়সূচি
                  </div>
                  <p className="font-bn mt-2 text-[18px] font-bold text-inkdark">{batch.routine.daysBn}</p>
                  <p className="font-bn mt-0.5 text-[15px] font-semibold text-inkdark/75">
                    {batch.routine.timeBn}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="card-dark rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0 text-copper" />
                  <div className="min-w-0">
                    <div className="font-bn text-sm font-bold text-copper-light">ঠিকানা</div>
                    <p className="font-bn mt-1.5 text-[15px] leading-[1.8] text-cream">{SITE.addressBn}</p>
                    <p className="font-en mt-1 text-xs leading-relaxed text-cream/55">{SITE.addressEn}</p>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bn mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-light transition hover:text-copper"
                    >
                      গুগল ম্যাপে দিকনির্দেশনা দেখুন <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={80}>
            <div className="card-dark rounded-3xl p-6 sm:p-8">
              <h3 className="font-bn text-xl font-bold text-cream sm:text-2xl">
                ভর্তির জন্য সরাসরি যোগাযোগ করুন
              </h3>
              <p className="font-bn mt-2 text-[14.5px] leading-relaxed text-cream/70">
                ভর্তি সংক্রান্ত যেকোনো তথ্যের জন্য ফোন করুন অথবা হোয়াটসঅ্যাপে বার্তা পাঠান।
              </p>

              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-copper/25 bg-petrol-deep/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-center gap-3.5">
                  <div className="grid size-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-copper-light to-copper-deep text-[#24140d] shadow-lg">
                    <Phone size={24} strokeWidth={2.4} />
                  </div>
                  <div>
                    <div className="font-bn text-xs font-semibold text-cream/65">যোগাযোগ</div>
                    <a
                      href={TEL_HREF}
                      className="font-en text-[26px] font-extrabold leading-tight text-copper-light sm:text-[30px]"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </div>
                <a href={TEL_HREF} className={btn("orange", "md", "w-full shrink-0 sm:w-auto")}>
                  <Phone size={17} /> কল করুন
                </a>
              </div>

              <form onSubmit={onSubmit} className="mt-7 space-y-4">
                <div className="font-bn text-sm font-semibold text-cream/85">
                  অথবা নিচে তথ্য লিখে সরাসরি WhatsApp বার্তা পাঠান:
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="seat-name" className="font-bn mb-1.5 block text-sm text-cream/80">
                      শিক্ষার্থীর নাম
                    </label>
                    <input
                      id="seat-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="পুরো নাম লিখুন"
                      maxLength={80}
                      className="h-12 w-full rounded-xl border border-copper/25 bg-petrol-deep/80 px-3.5 font-bn text-[15px] text-cream outline-none transition placeholder:text-cream/35 focus:border-copper focus:ring-2 focus:ring-copper/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="seat-phone" className="font-bn mb-1.5 block text-sm text-cream/80">
                      মোবাইল নম্বর
                    </label>
                    <input
                      id="seat-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^\d\u09E6-\u09EF+\-\s]/g, ""))}
                      placeholder="01XXXXXXXXX"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={18}
                      className="h-12 w-full rounded-xl border border-copper/25 bg-petrol-deep/80 px-3.5 font-en text-[16px] text-cream outline-none transition placeholder:text-cream/35 focus:border-copper focus:ring-2 focus:ring-copper/25"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="seat-purpose" className="font-bn mb-1.5 block text-sm text-cream/80">
                    কী সম্পর্কে জানতে চান?
                  </label>
                  <select
                    id="seat-purpose"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="h-12 w-full rounded-xl border border-copper/25 bg-petrol-deep px-3.5 font-bn text-[15px] text-cream outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/25"
                  >
                    {purposes.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p role="alert" className="font-bn rounded-xl bg-[#ff5a4d]/12 px-3.5 py-2.5 text-sm font-medium text-[#ffb4ad]">
                    {error}
                  </p>
                )}

                <button type="submit" className={btn("orange", "lg", "w-full")}>
                  <MessageCircle size={19} /> WhatsApp-এ সিট বুকিং বার্তা পাঠান
                </button>

                {sentUrl && (
                  <div className="font-bn flex flex-col gap-2 rounded-xl border border-copper/30 bg-copper/10 px-4 py-3 text-sm text-cream sm:flex-row sm:items-center sm:justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 size={17} className="shrink-0 text-copper-light" />
                      WhatsApp খুলেছে—পাঠাতে Send চাপুন।
                    </span>
                    <a
                      href={sentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-copper-light underline"
                    >
                      না খুললে এখানে ক্লিক করুন
                    </a>
                  </div>
                )}
              </form>

              <p className="font-bn mt-4 text-center text-xs text-cream/50">
                সাধারণ জিজ্ঞাসার জন্য:{" "}
                <a href={waGeneralHref} target="_blank" rel="noopener noreferrer" className="text-copper-light underline">
                  হোয়াটসঅ্যাপে বার্তা দিন
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
