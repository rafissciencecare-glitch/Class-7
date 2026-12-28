import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { ShieldLogo } from "./ShieldLogo";
import { btn } from "./Button";
import { SITE, TEL_HREF } from "@/data/site";
import { useBatch } from "@/context/BatchContext";

const NAV_LINKS = [
  { labelBn: "কোর্স ফিচার্স", href: "#features" },
  { labelBn: "ক্লাসের মান দেখুন", href: "#demo-class" },
  { labelBn: "পোস্টার", href: "#poster" },
  { labelBn: "ভর্তি তথ্য", href: "#admission" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const batch = useBatch();

  return (
    <header className="sticky top-0 z-50 border-b border-copper/15 bg-petrol/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8">
        <a href={batch.hash} className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <ShieldLogo size={50} />
          <span className="flex flex-col leading-tight">
            <span className="font-serif-en whitespace-nowrap text-[18px] font-extrabold tracking-tight text-cream">
              {SITE.mentorName}
            </span>
            <span className="font-en whitespace-nowrap text-[9px] font-semibold tracking-[0.14em] text-copper">
              RAFI&apos;S SCIENCE CARE
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-bn text-[15px] font-medium text-cream/80 transition hover:text-copper-light"
            >
              {item.labelBn}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={TEL_HREF}
            aria-label={`কল করুন ${SITE.phone}`}
            className={btn("orange", "sm", "px-3 sm:px-3.5")}
          >
            <Phone size={15} strokeWidth={2.4} />
            <span className="font-bn text-[14px] font-bold sm:hidden">কল করুন</span>
            <span className="font-en hidden text-[14px] font-bold tracking-wide sm:inline">
              {SITE.phone}
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
            aria-expanded={open}
            className="grid size-10 cursor-pointer place-items-center rounded-xl border border-copper/30 bg-white/[0.03] text-cream transition hover:border-copper lg:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-copper/15 bg-petrol-deep/98 px-4 py-3 backdrop-blur-xl sm:px-6 lg:hidden">
          <nav className="mx-auto grid max-w-6xl gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-bn rounded-xl px-3 py-2.5 text-[15px] font-medium text-cream transition hover:bg-copper/10 hover:text-copper-light"
              >
                {item.labelBn}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
