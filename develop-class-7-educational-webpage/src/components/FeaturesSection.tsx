import {
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Lightbulb,
  Monitor,
  NotebookPen,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { useBatch } from "@/context/BatchContext";

const ICONS: LucideIcon[] = [Monitor, NotebookPen, Lightbulb, CalendarCheck, ClipboardList, BookOpen];

export function FeaturesSection() {
  const batch = useBatch();

  return (
    <section id="features" className="border-t border-copper/10 bg-petrol-deep py-14 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="inline-flex items-center rounded-full border border-copper/25 bg-copper/10 px-3.5 py-1">
            <span className="font-bn text-xs font-semibold text-copper-light">কোর্স ফিচার্স</span>
          </div>
          <h2 className="font-bn mt-3 text-[26px] font-bold leading-snug text-cream sm:text-4xl">
            {batch.featuresTitleBn}
          </h2>
          <p className="font-bn mt-2.5 text-[15px] leading-relaxed text-cream/70 sm:text-base">
            {batch.featuresSubBn}
          </p>
        </Reveal>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {batch.features.map((f, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={f.titleBn} delay={i * 55}>
                <article className="card-cream group flex h-full items-start gap-4 rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 sm:p-6">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#d99471]/22 text-[#9c5133] ring-1 ring-[#c57c58]/25">
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bn text-[19px] font-bold text-inkdark">{f.titleBn}</h3>
                    <p className="font-bn mt-1.5 text-[14px] leading-[1.75] text-inkdark/75">
                      {f.descBn}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
