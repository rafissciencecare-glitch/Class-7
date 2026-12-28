import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, XCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button, btn } from "@/components/Button";
import { AdSlot } from "@/components/AdSlot";
import { getChapterBySlug, getQuestionsByChapter } from "@/data/examQuestions";
import { useBatch } from "@/context/BatchContext";

const EXAM_DURATION = 20 * 60;
const OPTION_LETTERS = ["A", "B", "C", "D", "E"];
const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
function bnNum(n: number) {
  return String(n)
    .split("")
    .map((ch) => BN_DIGITS[Number(ch)] ?? ch)
    .join("");
}

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const TARGET_KEY = "rsc:scrollTarget";
function goToSection(target: string) {
  try {
    sessionStorage.setItem(TARGET_KEY, target);
  } catch {
    /* ignore */
  }
}

export function ExamView({ slug }: { slug: string }) {
  const batch = useBatch();
  const chapter = useMemo(() => getChapterBySlug(slug), [slug]);
  const questions = useMemo(
    () => (chapter ? getQuestionsByChapter(chapter.chapter) : []),
    [chapter],
  );

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
  const submittedRef = useRef(false);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (submitted) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [timeLeft, submitted, handleSubmit]);

  if (!chapter || questions.length === 0) {
    return (
      <div className="min-h-screen bg-petrol text-cream">
        <SiteHeader />
        <main className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className="font-bn text-2xl font-bold text-cream">পরীক্ষাটি খুঁজে পাওয়া যায়নি</h1>
          <p className="font-bn mt-2 text-sm text-cream/70">এই অধ্যায়ের অনুশীলন প্রশ্ন এখনো যোগ করা হয়নি।</p>
          <a href={batch.hash} onClick={() => goToSection("demo-class")} className={btn("orange", "md", "mt-6")}>
            <ArrowLeft size={16} /> ডেমো ক্লাসে ফিরে যান
          </a>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const total = questions.length;
  const answered = questions.filter((q) => answers[q.id] !== undefined).length;
  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const wrong = answered - score;
  const skipped = total - answered;
  const lowTime = timeLeft <= 60;
  const percent = Math.round((score / total) * 100);

  return (
    <div className="min-h-screen bg-petrol text-cream">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-8 pb-16 sm:px-6 sm:py-12">
        <a
          href={batch.hash}
          onClick={() => goToSection("demo-class")}
          className="font-bn inline-flex items-center gap-1.5 text-sm font-medium text-cream/70 transition hover:text-copper-light"
        >
          <ArrowLeft size={15} /> ডেমো ক্লাসে ফিরে যান
        </a>

        <div className="mt-4">
          <span className="font-bn text-xs font-semibold text-copper-light">
            {batch.bnClass} {batch.subjectBn} · Chapter 3 অনুশীলন
          </span>
          <h1 className="font-en mt-1.5 text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">
            Cell Division — MCQ Model Test
          </h1>
          <p className="font-bn mt-2 text-[14px] leading-relaxed text-cream/70">
            {bnNum(total)}টি প্রশ্ন · সময় {total >= 20 ? "২০ মিনিট" : "১৫ মিনিট"} · সময় শেষ হলে স্বয়ংক্রিয়ভাবে জমা
            হবে। প্রশ্ন ও উত্তরগুলো উপরের নমুনা ক্লাসের উপর ভিত্তি করে তৈরি।
          </p>
        </div>

        {!submitted && (
          <div className="pointer-events-none sticky top-[80px] z-20 mt-5 flex justify-end">
            <div
              className={`pointer-events-auto font-en inline-flex items-center gap-3 rounded-xl border px-4 py-2 text-base font-bold tabular-nums shadow-lg backdrop-blur-md transition ${
                lowTime
                  ? "animate-pulse border-[#ff6b5e] bg-[#3a1210] text-[#ffb4ad]"
                  : "border-copper/40 bg-petrol-deep/90 text-cream"
              }`}
            >
              <span className="text-xs font-semibold text-cream/65">
                উত্তর: {answered}/{total}
              </span>
              <span className="inline-flex items-center gap-1.5 text-copper-light">
                <Clock size={16} />
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        )}

        {submitted && (
          <div className="card-cream mt-6 rounded-3xl p-6 text-center sm:p-8">
            <div className="font-bn text-xs font-bold text-[#9c5133]">আপনার ফলাফল</div>
            <div className="font-en mt-1 text-5xl font-extrabold text-inkdark">
              {score}
              <span className="text-2xl text-inkdark/50">/{total}</span>
            </div>
            <p className="font-bn mt-2 text-sm font-semibold text-inkdark/80">
              {timeLeft <= 0 ? "সময় শেষ! " : ""}
              {score === total
                ? "দারুণ! পূর্ণ নম্বর পেয়েছেন।"
                : percent >= 60
                  ? "ভালো করেছেন! আরেকটু অনুশীলন চালিয়ে যান।"
                  : "আরও ভালো প্রস্তুতি নিন—আপনি পারবেন!"}{" "}
              ({percent}%)
            </p>
            <div className="font-bn mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-[#1f7a52]/15 px-3 py-1 text-[#18633f]">
                সঠিক {score}
              </span>
              <span className="rounded-full bg-[#b3261e]/10 px-3 py-1 text-[#b3261e]">
                ভুল {wrong}
              </span>
              <span className="rounded-full bg-inkdark/10 px-3 py-1 text-inkdark/70">
                ফাঁকা {skipped}
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setTimeLeft(EXAM_DURATION);
                  submittedRef.current = false;
                  setSubmitted(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={btn("outlineDark", "md", "bg-white/60")}
              >
                <RotateCcw size={15} /> আবার চেষ্টা করুন
              </button>
              <a href={batch.hash} onClick={() => goToSection("demo-class")} className={btn("copper", "md")}>
                <ArrowLeft size={15} /> ডেমো ক্লাসে ফিরে যান
              </a>
            </div>
          </div>
        )}

        <ol className="mt-8 space-y-5">
          {questions.map((q, i) => (
            <li key={q.id} className="card-cream rounded-2xl p-5 shadow-card-dark">
              <div className="flex gap-2.5">
                <span className="font-en text-sm font-extrabold text-copper-deep">{i + 1}.</span>
                <div className="flex-1">
                  <p className="font-en text-[15.5px] font-semibold leading-relaxed text-inkdark">
                    {q.question}
                  </p>
                  {q.statements && q.statements.length > 0 && (
                    <ol className="font-en mt-2.5 space-y-1 text-sm text-inkdark/85">
                      {q.statements.map((st, si) => (
                        <li key={si} className="flex gap-2">
                          <span className="font-bold text-copper-deep">
                            {["i", "ii", "iii", "iv"][si] ?? si + 1}.
                          </span>
                          <span>{st}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === idx;
                  const isCorrect = idx === q.correctIndex;
                  let state =
                    "border-inkdark/12 bg-white/50 hover:border-copper-deep/50 hover:bg-white/85";
                  if (submitted) {
                    if (isCorrect) state = "border-[#1f7a52] bg-[#1f7a52]/12";
                    else if (selected) state = "border-[#b3261e] bg-[#b3261e]/10";
                    else state = "border-inkdark/10 bg-white/30 opacity-65";
                  } else if (selected) {
                    state = "border-copper-deep bg-[#d99471]/20";
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      aria-pressed={selected}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: idx }))}
                      className={`font-en flex items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-3 text-left text-sm transition ${state} ${
                        submitted ? "cursor-default" : "cursor-pointer"
                      }`}
                    >
                      <span className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                            selected || (submitted && isCorrect)
                              ? "bg-inkdark text-cream"
                              : "bg-inkdark/10 text-inkdark/70"
                          }`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="font-medium text-inkdark">{opt}</span>
                      </span>
                      {submitted && isCorrect && (
                        <CheckCircle2 size={18} className="shrink-0 text-[#1f7a52]" />
                      )}
                      {submitted && selected && !isCorrect && (
                        <XCircle size={18} className="shrink-0 text-[#b3261e]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && q.explanation && (
                <p className="font-en mt-3 rounded-xl bg-inkdark/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-inkdark/80">
                  <span className="font-bold text-inkdark">Explanation: </span>
                  {q.explanation}
                </p>
              )}
            </li>
          ))}
        </ol>

        {!submitted && (
          <>
            <Button size="lg" className="mt-8 w-full" onClick={handleSubmit}>
              উত্তর জমা দিন (Submit)
            </Button>
            {answered < total && (
              <p className="font-bn mt-2 text-center text-xs text-cream/60">
                এখনো {total - answered}টি প্রশ্নের উত্তর দেননি—তবে চাইলে জমা দিতে পারেন।
              </p>
            )}
          </>
        )}

        {batch.ad.enabled && <AdSlot className="mt-10" />}

        {/* Gentle bridge back to admission */}
        <div className="mt-8 rounded-2xl border border-copper/20 bg-petrol-mid/60 p-5 text-center">
          <p className="font-bn text-sm text-cream/80">
            {batch.bnClass} ({batch.versionEn}) {batch.subjectBn} অফলাইন ব্যাচে ভর্তি হতে চান?
          </p>
          <a href={batch.hash} onClick={() => goToSection("admission")} className={btn("orange", "md", "mt-3")}>
            ভর্তি তথ্য দেখুন
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
