import { CalendarDays, Clock, MapPin, Phone, Play } from "lucide-react";
import portraitUrl from "@/assets/dr-rafi-portrait.webp";
import { btn } from "./Button";
import { DnaDecor, MoleculeDecor } from "./ScienceDecor";
import { SITE, TEL_HREF } from "@/data/site";
import { useBatch } from "@/context/BatchContext";

export function Hero() {
  const batch = useBatch();

  return (
    <section className="relative overflow-hidden bg-petrol text-cream">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(820px 620px at 18% 14%, rgba(24, 112, 118, 0.34) 0%, rgba(4, 38, 41, 0) 70%), radial-gradient(680px 720px at 88% 48%, rgba(13, 70, 76, 0.5) 0%, rgba(4, 38, 41, 0) 72%)",
          }}
        />
        <DnaDecor
          className="absolute -left-24 -top-10 h-[300px] w-[210px] sm:-left-16 sm:h-[440px] sm:w-[320px]"
          opacity={0.18}
        />
        <MoleculeDecor className="absolute right-0 top-[36%] hidden w-[420px] lg:block" opacity={0.11} />
        <div className="bg-texture-dots absolute inset-0 opacity-25" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-3.5 pb-12 pt-4 sm:gap-10 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-7">
          {/* Admission status badge */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-poster-orange-light to-poster-orange px-3 py-1 shadow-[0_8px_20px_-8px_rgba(255,140,0,0.7)] sm:rounded-xl sm:px-4 sm:py-1.5">
            <span className="size-1.5 rounded-full bg-[#3a2100] sm:size-2" />
            <span className="font-bn text-[13px] font-bold leading-5 text-[#171009] sm:text-[15px] sm:leading-6">
              {batch.statusBn}
            </span>
          </div>

          {/* Headline */}
          <h1 className="mt-3 sm:mt-5">
            <span className="font-en block text-[14px] font-semibold text-cream sm:text-xl md:text-2xl">
              {batch.classLineEn}
            </span>
            <span className="font-serif-en text-copper-gradient mt-0.5 block text-[54px] font-black leading-[1.06] tracking-tight drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:mt-1 sm:text-[96px] md:text-[108px]">
              {batch.titleEn}
            </span>
            <span className="font-bn mt-0.5 block text-[26px] font-bold leading-[1.2] text-cream sm:text-[42px] md:text-[48px]">
              {batch.modeBn}
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-copper-sheen font-bn mt-2 text-[17px] font-bold leading-snug sm:mt-3 sm:text-[26px]">
            {batch.taglineBn}
          </p>

          {/* Free Class & Routine — visible right on mobile open, above the fold */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 sm:max-w-xl">
            <div className="card-dark rounded-2xl border-copper/45 p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-copper-light sm:gap-2.5">
                <CalendarDays size={15} className="shrink-0 sm:size-[18px]" />
                <span className="font-bn text-[12.5px] font-semibold sm:text-[14px]">
                  {batch.freeClass.labelBn}
                </span>
              </div>
              <p className="font-bn mt-2 text-[18px] font-bold leading-tight text-cream sm:text-[21px]">
                {batch.freeClass.dateBn}
              </p>
              <p className="font-bn mt-1 text-[12px] font-medium leading-snug text-cream/90 sm:text-[14px] sm:text-copper-light">
                {batch.freeClass.dayBn}, {batch.freeClass.timeBn}
              </p>
              <p className="font-bn mt-1 text-[11px] font-medium text-copper-light/90 sm:hidden">
                ক্যাম্পাসে
              </p>
            </div>

            <div className="card-dark rounded-2xl p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-copper-light sm:gap-2.5">
                <Clock size={15} className="shrink-0 sm:size-[18px]" />
                <span className="font-bn text-[12.5px] font-semibold sm:text-[14px]">সময়সূচি</span>
              </div>
              <p className="font-bn mt-2 text-[14px] font-bold leading-tight text-cream sm:text-[18px]">
                {batch.routine.daysBn}
              </p>
              <p className="font-bn mt-1 text-[12px] font-medium leading-snug text-cream/90 sm:text-[14px] sm:text-copper-light">
                {batch.routine.timeBn}
              </p>
              <p className="font-bn mt-1 text-[11px] font-medium text-copper-light/90 sm:hidden">
                নিয়মিত ক্লাস
              </p>
            </div>
          </div>

          {/* Short intro line */}
          <p className="font-bn mt-4 max-w-xl text-[13.5px] leading-[1.75] text-cream/75 sm:mt-5 sm:text-[16.5px]">
            {SITE.mentorBangla} ({SITE.mentorDegree})-এর তত্ত্বাবধানে {batch.bnClass} ({batch.versionEn}){" "}
            {batch.heroBodyBn}
          </p>

          {/* CTAs */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-row sm:items-center sm:gap-3">
            <a
              href={TEL_HREF}
              className={btn("orange", "lg", "w-full gap-1.5 px-2 text-[14px] sm:w-auto sm:px-7 sm:text-[17px]")}
            >
              <Phone size={17} strokeWidth={2.4} />
              কল করে ভর্তি করুন
            </a>
            <a
              href="#demo-class"
              className={btn("outline", "lg", "w-full gap-1.5 px-2 text-[14px] sm:w-auto sm:px-6 sm:text-[17px]")}
            >
              <Play size={15} className="fill-current" />
              ক্লাসের মান দেখুন
            </a>
          </div>

          <div className="font-bn mt-4 flex items-start gap-1.5 text-[12px] text-cream/60 sm:mt-5 sm:text-[13.5px] sm:items-center">
            <MapPin size={14} className="mt-1 shrink-0 text-copper sm:mt-0" />
            <span>{SITE.addressBn}</span>
          </div>
        </div>

        <div className="relative flex flex-col items-center lg:col-span-5 lg:pb-2">
          <div className="relative flex w-full max-w-[380px] flex-col items-center pt-4 sm:pt-6">
            <div
              className="absolute inset-x-5 bottom-14 top-0 rounded-t-[44px] rounded-b-[20px] border-2 border-[#ffd9ad]/60 bg-gradient-to-b from-petrol-soft/90 to-petrol-deep/95"
              style={{
                boxShadow:
                  "0 0 30px rgba(255, 190, 120, 0.22), inset 0 0 40px rgba(255, 190, 120, 0.06)",
              }}
            />
            <img
              src={portraitUrl}
              alt={`Dr. Rafi MBBS — ${batch.bnClass} ${batch.subjectBn} অফলাইন ব্যাচ`}
              width={447}
              height={558}
              fetchPriority="high"
              decoding="sync"
              className="relative z-10 w-[72%] max-w-[310px] object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.5)] sm:w-[78%]"
            />
            <div className="relative z-20 -mt-8 flex flex-col items-center rounded-2xl bg-petrol-deep/90 px-6 pb-3 pt-2 ring-1 ring-copper/30 backdrop-blur-md">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-en text-copper-gradient text-[32px] font-extrabold leading-none sm:text-[38px]">
                  {SITE.mentorName}
                </span>
                <span className="font-serif-en text-copper-gradient text-lg font-extrabold sm:text-xl">
                  {SITE.mentorDegree}
                </span>
              </div>
              <span className="font-bn mt-1.5 text-[12px] font-medium text-cream/70 sm:text-[13px]">
                {batch.subjectBn} মেন্টর · {SITE.brand}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
