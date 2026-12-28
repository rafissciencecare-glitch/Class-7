import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { TEL_HREF, whatsappHrefFor } from "@/data/site";
import { useBatch } from "@/context/BatchContext";

/** Compact sticky bottom bar on phones, for people arriving from SMS links. */
export function MobileCallBar() {
  const batch = useBatch();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-copper/25 bg-petrol-deep/95 px-3 pt-2.5 backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={TEL_HREF}
          className="font-bn flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-poster-orange-light to-poster-orange text-[15px] font-bold text-[#171009]"
        >
          <Phone size={16} strokeWidth={2.4} /> কল করুন
        </a>
        <a
          href={whatsappHrefFor(`${batch.bnClass} (${batch.versionEn}) ${batch.subjectBn}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bn flex h-11 items-center justify-center gap-2 rounded-xl border border-copper/40 bg-copper/10 text-[15px] font-semibold text-cream"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
    </div>
  );
}
