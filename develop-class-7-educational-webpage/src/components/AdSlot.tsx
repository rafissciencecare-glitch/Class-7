import { useState } from "react";
import { MonitorPlay, Play } from "lucide-react";
import { VideoPlayer } from "./VideoPlayer";
import { btn } from "./Button";
import { useBatch } from "@/context/BatchContext";

type Props = {
  className?: string;
};

/**
 * Promotional video embedded in the same custom-branded player as the class video.
 * - Vertical 9:16 player frame (no third-party logos, links or share controls visible).
 * - Click on the poster starts playback right here on the page.
 */
export function AdSlot({ className = "" }: Props) {
  const batch = useBatch();
  const ad = batch.ad;
  const [playing, setPlaying] = useState(false);

  if (!batch.ad.enabled || !batch.ad.youtubeId) return null;

  return (
    <aside
      aria-label="বিজ্ঞাপন"
      className={`card-dark relative overflow-hidden rounded-3xl ${className}`}
    >
      <div className="flex items-center justify-between border-b border-copper/15 px-4 py-2.5 sm:px-6">
        <span className="font-bn inline-flex items-center rounded-md bg-copper/10 px-2.5 py-0.5 text-[11px] font-semibold text-copper-light">
          বিজ্ঞাপন
        </span>
        <span className="font-en text-[10px] font-semibold tracking-[0.18em] text-cream/40">
          RAFI&apos;S SCIENCE CARE
        </span>
      </div>

      <div className="grid items-center gap-6 p-4 sm:grid-cols-[248px_minmax(0,1fr)] sm:gap-7 sm:p-6">
        <div className="mx-auto w-full max-w-[228px] sm:max-w-[248px]">
          <div className="overflow-hidden rounded-2xl bg-black shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] ring-1 ring-copper/30">
            {playing ? (
              <VideoPlayer
                videoId={ad.youtubeId}
                title="Rafi's Science Care"
                orientation="portrait"
                autoPlay
                className="rounded-none"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`${batch.bnClass} প্রমোশনাল ভিডিওটি চালান`}
                className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden bg-petrol-mid text-left"
              >
                <img
                  src={ad.thumbnail}
                  alt=""
                  width={540}
                  height={960}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-copper text-inkdark shadow-[0_0_0_10px_rgba(217,148,113,0.22)] transition duration-300 group-hover:scale-110">
                    <Play size={26} className="ml-1 fill-current" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 px-3 pb-3 text-center">
                  <span className="font-bn inline-block rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur">
                    প্লে বাটনে ট্যাপ করে দেখুন
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>

        <div className="text-center sm:text-left">
          <div className="font-bn inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-copper-light sm:justify-start">
            <MonitorPlay size={14} /> প্রমোশনাল ভিডিও
          </div>
          <h3 className="font-bn mt-2 text-xl font-bold leading-snug text-cream sm:text-2xl">
            {ad.headingBn}
          </h3>
          <p className="font-bn mx-auto mt-2 max-w-md text-[14px] leading-[1.85] text-cream/70 sm:mx-0">
            ডা. রাফির {batch.subjectBn} ক্লাসে কীভাবে বিষয়গুলো সহজ করে বোঝানো হয়, তার একটি সংক্ষিপ্ত ভিডিও—এই পেজেই সরাসরি
            দেখতে পারবেন।
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
            {!playing && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className={btn("copper", "sm", "px-4")}
              >
                <Play size={14} className="fill-current" /> ভিডিওটি দেখুন
              </button>
            )}
            <a href="#demo-class" className={btn("outline", "sm", "px-4")}>
              সম্পূর্ণ নমুনা ক্লাস দেখুন
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
