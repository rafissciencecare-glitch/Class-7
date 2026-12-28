import { useState } from "react";
import { Check, ClipboardCheck, Clock, Download, Play } from "lucide-react";
import { Reveal } from "./Reveal";
import { btn } from "./Button";
import { VideoPlayer } from "./VideoPlayer";
import type { GateState } from "./LeadGateDialog";
import { DEMO_CLASS, drivePdfUrl } from "@/data/resources";
import { useBatch } from "@/context/BatchContext";

type Props = {
  onDownloadNote: (gate: NonNullable<GateState>) => void;
};

const OBSERVE_POINTS = [
  "ধাপে ধাপে বোর্ডে ব্যাখ্যা",
  "ছবি ও ডায়াগ্রামের মাধ্যমে ধারণা",
  "পরীক্ষায় আসার মতো গুরুত্বপূর্ণ অংশ",
];

export function DemoClassSection({ onDownloadNote }: Props) {
  const batch = useBatch();
  const [playing, setPlaying] = useState(false);


  return (
    <section id="demo-class" className="relative overflow-hidden border-t border-copper/10 bg-petrol py-14 sm:py-20">
      <div className="pointer-events-none hidden sm:block absolute -right-40 top-20 size-[480px] rounded-full bg-copper/5 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-copper/25 bg-copper/10 px-3.5 py-1">
            <span className="font-bn text-xs font-semibold text-copper-light">{batch.bnClass} {batch.subjectBn} · নমুনা ক্লাস</span>
          </div>
          <h2 className="font-bn mt-3 text-[26px] font-bold leading-snug text-cream sm:text-4xl">
            ভর্তির আগে আমাদের পড়ানোর মান দেখে নিন
          </h2>
          <p className="font-bn mt-3 text-[15px] leading-[1.85] text-cream/75 sm:text-base">
            ক্লাসে কীভাবে বিষয় বুঝিয়ে বলা হয়, ডায়াগ্রাম ও উদাহরণ দিয়ে কতটা সহজ করে তোলা হয়—এই নমুনা
            ক্লাসটি দেখলেই পরিষ্কার ধারণা পাবেন।
          </p>
        </Reveal>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Video player */}
          <Reveal className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-copper/30 bg-[#031e21] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.85)]">
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-copper" />
                  <span className="font-bn text-xs font-semibold text-copper-light sm:text-sm">
                    {batch.bnClass} {batch.subjectBn} · নমুনা ক্লাস
                  </span>
                </div>
                <span className="font-bn inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-cream/70">
                  <Clock size={13} className="text-copper-light" /> {DEMO_CLASS.durationLabelBn}
                </span>
              </div>

              {playing ? (
                <div className="aspect-video w-full bg-black">
                  <VideoPlayer
                    videoId={DEMO_CLASS.youtubeId}
                    title={`${DEMO_CLASS.title} — Chapter ${DEMO_CLASS.chapter}`}
                    autoPlay
                    className="h-full w-full rounded-none border-0"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play sample class: ${DEMO_CLASS.title}`}
                  className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-petrol-mid text-left"
                >
                  <img
                    src={DEMO_CLASS.thumbnail}
                    alt="Cell Division — নমুনা ক্লাস"
                    width={854}
                    height={480}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/15 transition group-hover:bg-black/5" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-16 items-center justify-center rounded-full bg-copper text-inkdark shadow-[0_0_0_10px_rgba(217,148,113,0.25)] transition duration-300 group-hover:scale-110 sm:size-20">
                      <Play size={28} className="ml-1 fill-current sm:size-8" />
                    </span>
                  </div>
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <div>
                  <span className="font-en text-sm font-bold text-cream sm:text-base">
                    {DEMO_CLASS.title}
                  </span>
                  <span className="font-en ml-2 text-xs text-cream/55 sm:text-sm">
                    Chapter {DEMO_CLASS.chapter} · {batch.subjectEn}
                  </span>
                </div>
                <span className="font-bn text-xs text-copper-light/90">
                  {playing ? "নমুনা ক্লাস চলছে" : "প্লে বাটনে ট্যাপ করে দেখুন"}
                </span>
              </div>
            </div>

            <div className="mt-3 px-1 text-xs text-cream/55">
              <span className="font-bn">
                প্লেয়ারের কন্ট্রোল থেকে স্পিড বদলানো বা ফুলস্ক্রিনে দেখতে পারবেন।
              </span>
            </div>
          </Reveal>

          {/* Hand note & practice */}
          <Reveal className="lg:col-span-4" delay={80}>
            <div className="card-cream rounded-2xl p-5 sm:p-6">
              <span className="font-bn inline-block rounded-md bg-[#d99471]/20 px-2.5 py-1 text-xs font-bold text-[#8f482d]">
                হ্যান্ড নোট ও অনুশীলন
              </span>
              <h3 className="font-bn mt-3 text-xl font-bold leading-snug text-inkdark">
                নোট ও প্র্যাকটিসও দেখে নিন
              </h3>
              <p className="font-bn mt-2 text-[14px] leading-[1.8] text-inkdark/75">
                ক্লাসের সাথে ছাত্রছাত্রীদের যে হ্যান্ড নোট দেওয়া হয়, তার একটি নমুনা ও এই অধ্যায়ের MCQ
                প্র্যাকটিস নিচে দেওয়া হলো।
              </p>

              <ul className="mt-4 space-y-2.5">
                {OBSERVE_POINTS.map((pt) => (
                  <li key={pt} className="font-bn flex items-center gap-2.5 text-[14px] font-medium text-inkdark/85">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#d99471]/30 text-[#8f482d]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onDownloadNote({
                      key: `class9-bio-note-ch3`,
                      label: `Cell Division (Chapter 3) হ্যান্ড নোট`,
                      url: drivePdfUrl(DEMO_CLASS.noteDriveId),
                    })
                  }
                  className={btn("copper", "md", "w-full border border-[#a85d3f]/20")}
                >
                  <Download size={17} />
                  হ্যান্ড নোট ডাউনলোড
                </button>
                <a
                  href={`#/exam/${DEMO_CLASS.slug}`}
                  className={btn("outlineDark", "md", "w-full border-inkdark/25 bg-white/50")}
                >
                  <ClipboardCheck size={17} />
                  ২৫টি MCQ অনুশীলন করুন
                </a>
              </div>

              <p className="font-bn mt-4 text-center text-xs leading-relaxed text-inkdark/55">
                Chapter 3 (Cell Division)-এর হ্যান্ড নোট ও অনুশীলন প্রশ্ন।
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
