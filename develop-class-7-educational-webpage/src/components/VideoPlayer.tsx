import { useCallback, useEffect, useRef, useState } from "react";
import {
  Loader2,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Settings,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ShieldLogo } from "./ShieldLogo";

type Props = {
  videoId: string;
  title?: string;
  /** Extra classes for the outer player frame. */
  className?: string;
  /** Start playback as soon as the player is ready (use after a user click). */
  autoPlay?: boolean;
  /** "portrait" = 9:16 vertical player (for Shorts / ad video), "landscape" = 16:9 (default). */
  orientation?: "landscape" | "portrait";
};

type YouTubeEvent = { data: number; target: YouTubePlayer };

type YouTubePlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  destroy: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getVideoLoadedFraction: () => number;
  getIframe: () => HTMLIFrameElement;
  setPlaybackRate: (rate: number) => void;
};

type YouTubeApi = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: (e: YouTubeEvent) => void;
        onStateChange: (event: YouTubeEvent) => void;
        onError?: () => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const youtubeApiSrc = "https://www.youtube.com/iframe_api";
let youtubeApiPromise: Promise<YouTubeApi> | null = null;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  youtubeApiPromise ??= new Promise<YouTubeApi>((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      if (window.YT?.Player) resolve(window.YT);
    };
    if (!document.querySelector(`script[src="${youtubeApiSrc}"]`)) {
      const s = document.createElement("script");
      s.src = youtubeApiSrc;
      s.async = true;
      document.head.appendChild(s);
    }
  });
  return youtubeApiPromise;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
    : `${m}:${s.toString().padStart(2, "0")}`;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

function getStoredLead(): { name?: string; phone?: string } | null {
  try {
    const raw = localStorage.getItem("rsc:lead");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function VideoPlayer({
  videoId,
  title,
  className = "",
  autoPlay = false,
  orientation = "landscape",
}: Props) {
  const isPortrait = orientation === "portrait";
  const wrapperRef = useRef<HTMLDivElement>(null);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(90);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [hover, setHover] = useState<{ x: number; t: number } | null>(null);
  const [skipHint, setSkipHint] = useState<null | "l" | "r">(null);
  const [lead, setLead] = useState<{ name?: string; phone?: string } | null>(null);

  useEffect(() => {
    setLead(getStoredLead());
  }, []);

  // Init custom-controlled video engine
  useEffect(() => {
    let cancelled = false;
    let interval: number | null = null;
    setLoadError(false);
    setReady(false);

    loadYouTubeApi().then((YT) => {
      if (cancelled || !playerHostRef.current) return;
      playerRef.current = new YT.Player(playerHostRef.current, {
        videoId,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: autoPlay ? 1 : 0,
          controls: 1,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          showinfo: 0,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            setReady(true);
            setDuration(e.target.getDuration() || 0);
            setVolume(e.target.getVolume() ?? 90);
            if (autoPlay) {
              try {
                e.target.playVideo();
              } catch {
                /* ignore */
              }
            }
            e.target.getIframe().setAttribute("title", title ?? "Class video");
            interval = window.setInterval(() => {
              const p = playerRef.current;
              if (!p) return;
              try {
                setCurrent(p.getCurrentTime() || 0);
                setDuration(p.getDuration() || 0);
                const frac = p.getVideoLoadedFraction?.() ?? 0;
                setBuffered(frac * (p.getDuration() || 0));
              } catch {
                /* ignore */
              }
            }, 250);
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) {
              // Reset to start immediately so no third-party end-screen/share cards appear.
              try {
                e.target.seekTo(0, true);
                e.target.pauseVideo();
              } catch {
                /* ignore */
              }
              setCurrent(0);
              setPlaying(false);
              setBuffering(false);
              setControlsVisible(true);
              return;
            }
            setBuffering(e.data === YT.PlayerState.BUFFERING);
            setPlaying(e.data === YT.PlayerState.PLAYING);
          },
          onError: () => {
            if (!cancelled) {
              setLoadError(true);
              setBuffering(false);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (interval) window.clearInterval(interval);
      try {
        playerRef.current?.destroy?.();
      } catch {
        /* ignore */
      }
      playerRef.current = null;
      setReady(false);
    };
  }, [videoId, title, autoPlay, retryCount]);

  // Fullscreen tracking
  useEffect(() => {
    const onFs = () => setIsFs(document.fullscreenElement === wrapperRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  // Auto-hide controls while playing
  const showControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      if (playerRef.current && playing && !showSpeedMenu) setControlsVisible(false);
    }, 2600);
  }, [playing, showSpeedMenu]);

  useEffect(() => {
    showControls();
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [playing, showControls]);

  const togglePlay = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) p.pauseVideo();
    else p.playVideo();
  }, [playing]);

  const toggleMute = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    if (muted || volume === 0) {
      p.unMute();
      if (volume === 0) {
        p.setVolume(70);
        setVolume(70);
      }
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  }, [muted, volume]);

  const onVolume = useCallback(
    (v: number) => {
      setVolume(v);
      playerRef.current?.setVolume?.(v);
      if (v === 0) {
        playerRef.current?.mute?.();
        setMuted(true);
      } else if (muted) {
        playerRef.current?.unMute?.();
        setMuted(false);
      }
    },
    [muted],
  );

  const onSeek = useCallback((t: number) => {
    playerRef.current?.seekTo?.(t, true);
    setCurrent(t);
  }, []);

  const skip = useCallback((delta: number) => {
    const p = playerRef.current;
    if (!p?.getCurrentTime) return;
    const t = Math.max(0, Math.min((p.getCurrentTime() || 0) + delta, p.getDuration() || 0));
    p.seekTo(t, true);
    setCurrent(t);
  }, []);

  const onSpeed = (r: number) => {
    setSpeed(r);
    playerRef.current?.setPlaybackRate?.(r);
    setShowSpeedMenu(false);
    showControls();
  };

  const toggleFs = useCallback(async () => {
    if (!wrapperRef.current) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await wrapperRef.current.requestFullscreen?.();
    } catch {
      /* ignore */
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
      const el = wrapperRef.current;
      if (!el) return;
      const inFs = document.fullscreenElement === el;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inFs && !inView) return;
      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          skip(-10);
          flashHint("l");
          break;
        case "ArrowRight":
          e.preventDefault();
          skip(10);
          flashHint("r");
          break;
        case "ArrowUp":
          e.preventDefault();
          onVolume(Math.min(100, (muted ? 0 : volume) + 5));
          break;
        case "ArrowDown":
          e.preventDefault();
          onVolume(Math.max(0, (muted ? 0 : volume) - 5));
          break;
        case " ":
        case "k":
        case "K":
          e.preventDefault();
          togglePlay();
          break;
        case "f":
        case "F":
          e.preventDefault();
          void toggleFs();
          break;
        case "m":
        case "M":
          e.preventDefault();
          toggleMute();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, muted, volume, togglePlay, toggleMute, onVolume, toggleFs]);

  // Mobile double-tap to seek
  const lastTapRef = useRef<{ time: number; side: "l" | "r" | null }>({ time: 0, side: null });
  const hintTimerRef = useRef<number | undefined>(undefined);
  const flashHint = (side: "l" | "r") => {
    setSkipHint(side);
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => setSkipHint(null), 500);
  };
  const onTouchTap = (side: "l" | "r") => {
    const now = Date.now();
    const last = lastTapRef.current;
    if (last.side === side && now - last.time < 320) {
      skip(side === "l" ? -10 : 10);
      flashHint(side);
      lastTapRef.current = { time: 0, side: null };
    } else {
      lastTapRef.current = { time: now, side };
      showControls();
    }
  };

  const watermark = lead?.phone || lead?.name || "";
  const progressPct = duration > 0 ? (current / duration) * 100 : 0;
  const bufferedPct = duration > 0 ? (buffered / duration) * 100 : 0;

  // Stage keeps exact 16:9 or 9:16 ratio (inline or in fullscreen on any screen).
  const stageStyle: React.CSSProperties | undefined = isFs
    ? isPortrait
      ? {
          width: "min(100vw, calc(100vh * 9 / 16))",
          height: "min(100vh, calc(100vw * 16 / 9))",
        }
      : {
          width: "min(100vw, calc(100vh * 16 / 9))",
          height: "min(100vh, calc(100vw * 9 / 16))",
        }
    : undefined;

  return (
    <div
      ref={wrapperRef}
      tabIndex={0}
      onMouseMove={showControls}
      onMouseLeave={() => playing && setControlsVisible(false)}
      onContextMenu={(e) => e.preventDefault()}
      className={`clean-youtube-player group/player relative w-full select-none bg-black focus:outline-none ${
        isFs
          ? "fixed inset-0 h-screen w-screen"
          : `overflow-hidden ${isPortrait ? "aspect-[9/16]" : "aspect-video"}`
      } ${className || "rounded-2xl"}`}
      style={{ WebkitUserSelect: "none", userSelect: "none" }}
    >
      {/* Video stage */}
      <div
        className={`yt-crop-stage relative mx-auto overflow-hidden bg-black ${
          isFs
            ? "aspect-auto h-auto w-auto"
            : `h-full ${isPortrait ? "aspect-[9/16] max-w-full" : "aspect-video max-h-full w-full"}`
        }`}
        style={stageStyle}
      >
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ pointerEvents: "none" }}
        >
          <div
            ref={playerHostRef}
            aria-label={title}
            className="pointer-events-none absolute left-0 top-[-50%] h-[200%] w-full"
          />
        </div>
      </div>

      {/* Click catch — toggles play/pause (prevents touching the underlying embed) */}
      <button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={togglePlay}
        onDoubleClick={() => void toggleFs()}
        className="absolute inset-0 z-10 hidden cursor-pointer bg-transparent sm:block"
      />

      {/* Mobile tap zones */}
      <button
        type="button"
        aria-label="Rewind 10 seconds"
        onClick={() => onTouchTap("l")}
        className="absolute left-0 top-0 z-10 h-full w-[30%] cursor-pointer bg-transparent sm:hidden"
      />
      <button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={togglePlay}
        className="absolute left-[30%] top-0 z-10 h-full w-[40%] cursor-pointer bg-transparent sm:hidden"
      />
      <button
        type="button"
        aria-label="Forward 10 seconds"
        onClick={() => onTouchTap("r")}
        className="absolute right-0 top-0 z-10 h-full w-[30%] cursor-pointer bg-transparent sm:hidden"
      />

      {(!ready || buffering) && !loadError && (
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
          <Loader2 className="size-10 animate-spin text-copper-light" />
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-black/90 px-6 text-center">
          <p className="font-bn text-sm text-cream">ভিডিওটি এই মুহূর্তে লোড হচ্ছে না। আবার চেষ্টা করুন।</p>
          <button
            type="button"
            onClick={() => setRetryCount((c) => c + 1)}
            className="font-bn rounded-xl bg-copper px-4 py-2 text-xs font-bold text-inkdark"
          >
            আবার চেষ্টা করুন
          </button>
        </div>
      )}

      {/* Top brand bar (no third-party logo / share buttons) */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 bg-gradient-to-b from-black/75 to-transparent px-3 py-2 transition-opacity duration-300 sm:px-3.5 sm:py-2.5 ${
          controlsVisible || !playing ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <ShieldLogo size={32} className="shrink-0" />
          <div className="min-w-0 leading-tight">
            <div className="truncate font-en text-[12px] font-bold tracking-wide text-cream drop-shadow">
              {title ?? "Rafi's Science Care"}
            </div>
            <div className="font-en text-[9.5px] font-semibold tracking-[0.14em] text-copper-light/90">
              RAFI&apos;S SCIENCE CARE
            </div>
          </div>
        </div>
        {watermark && (
          <div className="shrink-0 rounded-full bg-black/50 px-2 py-0.5 font-en text-[9px] font-bold text-cream/80">
            {watermark}
          </div>
        )}
      </div>

      {/* Center big play when paused */}
      {!playing && ready && !loadError && (
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
          <div
            className={`grid animate-in fade-in zoom-in place-items-center rounded-full bg-copper/95 text-inkdark shadow-[0_0_0_10px_rgba(217,148,113,0.18)] ${
              isPortrait ? "size-16" : "size-20"
            }`}
          >
            <Play className={`ml-0.5 fill-current text-inkdark ${isPortrait ? "size-7" : "size-8"}`} />
          </div>
        </div>
      )}

      {skipHint && (
        <div
          className={`pointer-events-none absolute top-1/2 z-40 -translate-y-1/2 rounded-full bg-black/75 px-3 py-1.5 font-en text-xs font-semibold text-cream ${
            skipHint === "l" ? "left-[8%]" : "right-[8%]"
          }`}
          aria-hidden="true"
        >
          {skipHint === "l" ? "« 10s" : "10s »"}
        </div>
      )}

      {/* Bottom controls */}
      <div
        className={`absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-2.5 pb-2.5 pt-8 transition-opacity duration-300 sm:px-3.5 ${
          controlsVisible || !playing ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="relative mb-1.5">
          {hover && duration > 0 && (
            <div
              className="pointer-events-none absolute bottom-4 z-40 -translate-x-1/2"
              style={{ left: `${hover.x}px` }}
            >
              <div className="rounded-md bg-black/95 px-2 py-0.5 font-en text-[10px] font-bold tabular-nums text-cream">
                {formatTime(hover.t)}
              </div>
            </div>
          )}
          <div
            role="slider"
            aria-label="Seek video"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(current)}
            className="group/bar relative h-1.5 cursor-pointer rounded-full bg-white/25"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              onSeek(ratio * duration);
              showControls();
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const ratio = Math.max(0, Math.min(1, x / rect.width));
              setHover({ x, t: ratio * duration });
            }}
            onMouseLeave={() => setHover(null)}
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-white/30"
              style={{ width: `${bufferedPct}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-copper"
              style={{ width: `${progressPct}%` }}
            />
            <div
              className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-cream opacity-100 shadow transition-opacity"
              style={{ left: `calc(${progressPct}% - 6px)` }}
            />
          </div>
        </div>

        {isPortrait ? (
          /* Compact control row for the 9:16 vertical player — fits cleanly even at 260px width */
          <div className="flex items-center justify-between gap-0.5 text-cream">
            <div className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause" : "Play"}
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              >
                {playing ? (
                  <Pause className="size-4 fill-current" />
                ) : (
                  <Play className="ml-0.5 size-4 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => skip(-10)}
                aria-label="Rewind 10 seconds"
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              >
                <RotateCcw className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => skip(10)}
                aria-label="Forward 10 seconds"
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              >
                <RotateCw className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="size-4" />
                ) : (
                  <Volume2 className="size-4" />
                )}
              </button>
            </div>

            <div className="font-en whitespace-nowrap text-[10.5px] font-semibold tabular-nums tracking-tight">
              {formatTime(current)} <span className="text-cream/45">/ {formatTime(duration)}</span>
            </div>

            <div className="flex shrink-0 items-center gap-0.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowSpeedMenu((v) => !v)}
                  aria-label="Change speed"
                  className="flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-1.5 font-en text-[11px] font-bold hover:bg-white/15"
                >
                  {speed}x
                </button>
                {showSpeedMenu && (
                  <div className="absolute bottom-10 right-0 z-50 min-w-[84px] rounded-xl border border-white/10 bg-black/95 p-1 shadow-2xl">
                    {SPEEDS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => onSpeed(r)}
                        className={`w-full cursor-pointer rounded-lg px-2 py-1 text-left font-en text-xs hover:bg-white/10 ${
                          speed === r ? "text-copper-light" : "text-cream"
                        }`}
                      >
                        {r}x {speed === r && "✓"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => void toggleFs()}
                aria-label={isFs ? "Exit fullscreen" : "Fullscreen"}
                className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              >
                {isFs ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
              </button>
            </div>
          </div>
        ) : (
          /* Full control row for the 16:9 class player */
          <div className="flex items-center gap-1.5 text-white sm:gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="grid size-9 cursor-pointer place-items-center rounded-full transition hover:bg-white/15"
            >
              {playing ? <Pause className="size-5 fill-current" /> : <Play className="ml-0.5 size-5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={() => skip(-10)}
              aria-label="Rewind 10 seconds"
              className="grid size-9 cursor-pointer place-items-center rounded-full transition hover:bg-white/15"
            >
              <RotateCcw className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => skip(10)}
              aria-label="Forward 10 seconds"
              className="grid size-9 cursor-pointer place-items-center rounded-full transition hover:bg-white/15"
            >
              <RotateCw className="size-[18px]" />
            </button>

            <div className="group/vol flex items-center gap-1">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="grid size-9 cursor-pointer place-items-center rounded-full transition hover:bg-white/15"
              >
                {muted || volume === 0 ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                onChange={(e) => onVolume(Number(e.target.value))}
                aria-label="Volume"
                className="hidden h-1 w-0 cursor-pointer accent-[#d99471] transition-all duration-300 group-hover/vol:w-20 sm:block"
              />
            </div>

            <div className="font-en text-[11px] font-medium tabular-nums tracking-tight sm:text-xs">
              {formatTime(current)} <span className="text-white/50">/ {formatTime(duration)}</span>
            </div>

            <div className="ml-auto flex items-center gap-1">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowSpeedMenu((v) => !v)}
                  aria-label="Change speed"
                  className="flex h-9 cursor-pointer items-center gap-1 rounded-full px-2.5 font-en text-xs font-bold transition hover:bg-white/15"
                >
                  <Settings className="size-4" /> {speed}x
                </button>
                {showSpeedMenu && (
                  <div className="absolute bottom-11 right-0 min-w-[110px] rounded-xl border border-white/10 bg-black/95 p-1.5 shadow-2xl backdrop-blur">
                    {SPEEDS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => onSpeed(r)}
                        className={`w-full cursor-pointer rounded-lg px-3 py-1.5 text-left font-en text-xs font-medium transition hover:bg-white/10 ${
                          speed === r ? "text-copper-light" : "text-white"
                        }`}
                      >
                        {r}x {speed === r && "✓"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => void toggleFs()}
                aria-label={isFs ? "Exit fullscreen" : "Fullscreen"}
                className="grid size-9 cursor-pointer place-items-center rounded-full transition hover:bg-white/15"
              >
                {isFs ? <Minimize className="size-[18px]" /> : <Maximize className="size-[18px]" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
