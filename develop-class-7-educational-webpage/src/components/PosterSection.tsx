import { useState } from "react";
import { Download, Maximize2, X } from "lucide-react";
import { Reveal } from "./Reveal";
import { Modal } from "./Modal";
import { btn } from "./Button";
import { useBatch } from "@/context/BatchContext";

export function PosterSection() {
  const batch = useBatch();
  const [open, setOpen] = useState(false);

  return (
    <section id="poster" className="border-t border-copper/10 bg-petrol py-14 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="font-en text-xs font-bold uppercase tracking-[0.22em] text-copper">
            Official Poster
          </span>
          <h2 className="font-bn mt-2 text-[26px] font-bold leading-snug text-cream sm:text-3xl">
            ব্যাচের অফিসিয়াল পোস্টার
          </h2>
          <p className="font-bn mt-2.5 text-[14.5px] leading-relaxed text-cream/70">
            পোস্টারটি বড় করে দেখতে ট্যাপ করুন অথবা সরাসরি ডাউনলোড করুন।
          </p>
        </Reveal>

        <div className="mt-9 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex justify-center lg:col-span-5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`${batch.bnClass} ব্যাচের পোস্টার বড় করে দেখুন`}
              className="group block w-full max-w-[330px] cursor-pointer overflow-hidden rounded-2xl border border-copper/35 bg-petrol-deep shadow-[0_30px_70px_-25px_rgba(0,0,0,0.85)] transition duration-300 hover:-translate-y-1 hover:border-copper/75 sm:max-w-[370px]"
            >
              <img
                src={batch.posterImg}
                alt={`${batch.bnClass} (${batch.versionEn}) Science অফলাইন ব্যাচ অফিসিয়াল পোস্টার`}
                width={1080}
                height={1440}
                loading="eager"
                decoding="async"
                className="block h-auto w-full transition duration-300 group-hover:opacity-95"
              />
            </button>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <div className="mx-auto max-w-lg lg:mx-0">
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-copper/20 bg-petrol-mid/50 p-4">
                <div>
                  <div className="font-bn text-xs text-copper-light">ফ্রি ক্লাস</div>
                  <div className="font-bn mt-1 text-sm font-semibold text-cream">
                    {batch.freeClass.fullBn}
                  </div>
                </div>
                <div>
                  <div className="font-bn text-xs text-copper-light">সময়সূচি</div>
                  <div className="font-bn mt-1 text-sm font-semibold text-cream">
                    {batch.routine.fullBn}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={batch.posterDownloadUrl} className={btn("orange", "md", "w-full sm:w-auto")}>
                  <Download size={17} /> পোস্টার ডাউনলোড করুন
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className={btn("outline", "md", "w-full sm:w-auto")}
                >
                  <Maximize2 size={16} /> পুরো পোস্টার দেখুন
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label={`${batch.bnClass} ব্যাচের অফিসিয়াল পোস্টার`}
        hideClose
        className="max-w-[540px]"
      >
        <div className="overflow-hidden rounded-2xl border border-copper/30 bg-petrol-deep p-2 shadow-2xl">
          <div className="flex items-center justify-between px-2 pb-2 pt-1">
            <span className="font-bn text-xs text-cream/70">অফিসিয়াল ব্যাচ পোস্টার</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="বন্ধ করুন"
              className="grid size-8 cursor-pointer place-items-center rounded-full bg-white/10 text-cream hover:bg-white/20"
            >
              <X size={17} />
            </button>
          </div>
          <img
            src={batch.posterImg}
            alt={`${batch.bnClass} অফলাইন ব্যাচ অফিসিয়াল পোস্টার`}
            className="max-h-[68vh] w-full rounded-xl object-contain"
          />
          <a href={batch.posterDownloadUrl} className={btn("orange", "md", "mt-2.5 w-full")}>
            <Download size={16} /> পোস্টার ডাউনলোড করুন
          </a>
        </div>
      </Modal>
    </section>
  );
}
