import { Clock, MapPin, Phone } from "lucide-react";
import { ShieldLogo } from "./ShieldLogo";
import { SITE, TEL_HREF } from "@/data/site";
import { useBatch } from "@/context/BatchContext";

export function SiteFooter() {
  const batch = useBatch();

  return (
    <footer className="border-t border-copper/15 bg-petrol-deep text-cream">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <ShieldLogo size={62} />
            <div>
              <div className="font-serif-en text-xl font-extrabold text-cream">
                {SITE.mentorName} <span className="text-sm text-copper">{SITE.mentorDegree}</span>
              </div>
              <div className="font-en text-[10px] font-semibold tracking-[0.2em] text-copper">
                RAFI&apos;S SCIENCE CARE
              </div>
            </div>
          </div>
          <p className="font-bn mt-4 text-sm text-cream/70">
            {batch.bnClass} ({batch.versionEn}) {batch.subjectBn} {batch.modeBn} · {batch.taglineBn}
          </p>
        </div>

        <div className="md:col-span-4">
          <div className="font-bn text-sm font-semibold text-copper-light">যোগাযোগ ও ঠিকানা</div>
          <ul className="mt-3 space-y-3 text-sm text-cream/80">
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="mt-1 text-copper" />
              <a href={TEL_HREF} className="font-en text-base font-semibold hover:text-copper-light">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-1 shrink-0 text-copper" />
              <span className="font-bn leading-relaxed">{SITE.addressBn}</span>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="font-bn text-sm font-semibold text-copper-light">ক্লাসের সময়সূচি</div>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li className="font-bn flex items-start gap-2.5">
              <Clock size={16} className="mt-1 shrink-0 text-copper" />
              <span>{batch.routine.fullBn}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-copper/10 px-4 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {SITE.brand} — সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}
