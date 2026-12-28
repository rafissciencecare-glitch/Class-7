import { useEffect, useRef } from "react";
import { useHashRoute } from "@/hooks/useHashRoute";
import { Home } from "@/pages/Home";
import { ExamView } from "@/pages/ExamView";
import { getChapterBySlug } from "@/data/examQuestions";
import { BATCH } from "@/data/batches";

const HOME_TITLE = `${BATCH.labelEn} ${BATCH.subjectEn} অফলাইন ব্যাচ — Dr. Rafi's Science Care, Bogura`;
const HEADER_OFFSET = 88;
const SCROLL_TARGET_KEY = "rsc:scrollTarget";

function scrollToId(id: string, behavior: ScrollBehavior = "smooth") {
  const el = document.getElementById(id);
  if (!el) return;
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
  window.scrollTo({ top: y, left: 0, behavior });
}

export default function App() {
  const route = useHashRoute();
  const viewKey = route.name === "exam" ? `exam:${route.slug}` : "home";
  const lastViewRef = useRef<string>(viewKey);
  const mountedRef = useRef(false);

  // Smooth in-page scrolling for anchors without altering the URL.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as Element | null;
      const link = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#") || href.startsWith("#/") || href.length < 2) return;

      const id = decodeURIComponent(href.slice(1));

      if (window.location.hash.startsWith("#/exam/")) {
        e.preventDefault();
        try {
          sessionStorage.setItem(SCROLL_TARGET_KEY, id);
        } catch {
          /* ignore */
        }
        window.location.hash = "#/";
        return;
      }

      e.preventDefault();
      scrollToId(id, "smooth");
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const switchedView = lastViewRef.current !== viewKey || !mountedRef.current;
    lastViewRef.current = viewKey;
    mountedRef.current = true;

    if (route.name === "exam") {
      const chapter = getChapterBySlug(route.slug);
      document.title = chapter
        ? `${chapter.title} — অনুশীলন টেস্ট | Rafi's Science Care`
        : "অনুশীলন টেস্ট | Rafi's Science Care";
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    document.title = HOME_TITLE;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        "content",
        `${BATCH.classLineEn} ${BATCH.subjectEn} ${BATCH.modeBn} — ${BATCH.taglineBn}। ডা. রাফি (MBBS)। ফ্রি ক্লাস: ${BATCH.freeClass.fullBn}। ভর্তি চলছে — কল করুন 01798416968।`,
      );
    }

    if (!switchedView) return;

    let targetId = "";
    try {
      targetId = sessionStorage.getItem(SCROLL_TARGET_KEY) || "";
      sessionStorage.removeItem(SCROLL_TARGET_KEY);
    } catch {
      targetId = "";
    }

    if (targetId) {
      const timer = window.setTimeout(() => scrollToId(targetId, "instant" as ScrollBehavior), 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewKey]);

  return route.name === "exam" ? <ExamView slug={route.slug} /> : <Home />;
}
