"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  Plane,
} from "lucide-react";
import type { WeddingData, WeddingEvent } from "@/types/wedding";
import { useCountdown } from "../shared/useCountdown";
import { ScratchCanvas } from "../shared/ScratchCanvas";
import { useBgMusic } from "../shared/useBgMusic";
import { submitWeddingRsvp } from "../shared/submitRsvp";
import "./template-1.css";

interface Props {
  wedding: WeddingData;
  isPreview?: boolean;
}

const HEART_SVG_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const HEARTS_DATA = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.3 + 2) % 98}%`,
  size: 14 + (i % 6) * 3,
  dur: `${7 + (i % 5) * 1.4}s`,
  delay: `${-(i * 0.58).toFixed(2)}s`,
  drift: `${((i % 7) - 3) * 2}vw`,
  opacity: 0.5 + (i % 4) * 0.1,
}));

const BURST_DATA = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  variant:
    i % 5 === 0 || i % 5 === 1
      ? "gold"
      : i % 5 === 2 || i % 5 === 3
      ? "rose"
      : "cream",
  left: `${45 + ((i * 3.7) % 10)}%`,
  size: 18 + ((i * 11) % 42),
  tx: `${(((i * 17) % 90) - 45).toFixed(1)}vw`,
  rot: `${(((i * 13) % 60) - 30).toFixed(0)}deg`,
  dur: `${(1.6 + (i % 7) * 0.18).toFixed(2)}s`,
  delay: `${((i % 5) * 0.08).toFixed(2)}s`,
}));

const PETALS_DATA = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7 + 2) % 96}%`,
  w: 10 + (i % 3) * 4,
  h: 13 + (i % 3) * 4,
  dur: `${6 + (i % 4) * 1.3}s`,
  delay: `${(i % 5) * 0.7}s`,
  color: i % 2 === 0 ? "var(--t1-rose-600)" : "var(--t1-red-500)",
}));

function RitualIllustration({ motif }: { motif?: WeddingEvent["motif"] }) {
  if (motif === "tel") {
    // Kalash with mango leaves & auspicious coconut + oil diya
    return (
      <div className="t1-ritual-card" aria-hidden="true">
        <div className="t1-ritual-card__glow" />
        <svg viewBox="0 0 200 200" fill="none" className="t1-ritual-card__art">
          <path
            d="M100 26 C92 42 84 52 80 68 C88 60 95 56 100 66 C105 56 112 60 120 68 C116 52 108 42 100 26 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="rgba(235,208,140,0.18)"
          />
          <path
            d="M80 74 C60 66 52 54 44 46 C54 64 62 76 74 82"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M120 74 C140 66 148 54 156 46 C146 64 138 76 126 82"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse cx="100" cy="70" rx="18" ry="12" stroke="currentColor" strokeWidth="2.2" fill="rgba(235,208,140,0.22)" />
          <path
            d="M72 88 H128 L120 98 H80 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="rgba(235,208,140,0.16)"
          />
          <path
            d="M80 98 C56 110 54 148 76 164 H124 C146 148 144 110 120 98 Z"
            stroke="currentColor"
            strokeWidth="2.4"
            fill="rgba(235,208,140,0.14)"
          />
          <path d="M62 132 H138" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M100 116 L108 132 L100 148 L92 132 Z" stroke="currentColor" strokeWidth="1.6" fill="rgba(235,208,140,0.2)" />
          <path d="M58 172 H142" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="44" cy="148" r="10" stroke="currentColor" strokeWidth="1.6" fill="rgba(235,208,140,0.1)" />
          <circle cx="156" cy="148" r="10" stroke="currentColor" strokeWidth="1.6" fill="rgba(235,208,140,0.1)" />
          <path d="M44 134 C48 138 48 142 44 146 C40 142 40 138 44 134 Z" fill="currentColor" />
          <path d="M156 134 C160 138 160 142 156 146 C152 142 152 138 156 134 Z" fill="currentColor" />
        </svg>
        <span className="t1-ritual-card__tag">Shubh Ritual</span>
      </div>
    );
  }

  if (motif === "matra") {
    // Sacred Puja Thali / Lotus & Diya motif
    return (
      <div className="t1-ritual-card" aria-hidden="true">
        <div className="t1-ritual-card__glow" />
        <svg viewBox="0 0 200 200" fill="none" className="t1-ritual-card__art">
          <circle cx="100" cy="108" r="62" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5" opacity="0.55" />
          <path
            d="M100 32 C110 50 110 66 100 78 C90 66 90 50 100 32 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="rgba(235,208,140,0.28)"
          />
          <path
            d="M100 58 C122 58 136 74 140 94 C122 92 108 82 100 78 C92 82 78 92 60 94 C64 74 78 58 100 58 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="rgba(235,208,140,0.14)"
          />
          <path
            d="M100 76 C128 84 148 102 152 122 C132 122 114 114 100 108 C86 114 68 122 48 122 C52 102 72 84 100 76 Z"
            stroke="currentColor"
            strokeWidth="2"
            fill="rgba(235,208,140,0.12)"
          />
          <path
            d="M54 138 C70 156 130 156 146 138 C134 144 66 144 54 138 Z"
            stroke="currentColor"
            strokeWidth="2.2"
            fill="rgba(235,208,140,0.2)"
          />
          <path
            d="M100 120 C108 128 108 138 100 144 C92 138 92 128 100 120 Z"
            fill="currentColor"
          />
          <circle cx="72" cy="164" r="6" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="100" cy="168" r="7" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="128" cy="164" r="6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <span className="t1-ritual-card__tag">Divine Blessings</span>
      </div>
    );
  }

  // Vidai — ornate royal palanquin / blessings motif
  return (
    <div className="t1-ritual-card" aria-hidden="true">
      <div className="t1-ritual-card__glow" />
      <svg viewBox="0 0 200 200" fill="none" className="t1-ritual-card__art">
        <path
          d="M28 84 H172"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M52 84 C68 48 132 48 148 84 Z"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="rgba(235,208,140,0.16)"
        />
        <path d="M100 38 V52" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="34" r="5" fill="currentColor" />
        <rect
          x="56"
          y="84"
          width="88"
          height="62"
          rx="10"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="rgba(235,208,140,0.1)"
        />
        <path
          d="M72 146 V106 C72 96 128 96 128 106 V146"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M62 110 C80 120 120 120 138 110" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 4" />
        <path
          d="M22 146 H178"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M66 168 L74 162 L82 168 M92 168 L100 162 L108 168 M118 168 L126 162 L134 168"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span className="t1-ritual-card__tag">With Warm Blessings</span>
    </div>
  );
}

function LazyEventVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActivated(true);
            if (el.getAttribute("src")) {
              el.play().catch(() => {});
            }
          } else {
            el.pause();
          }
        });
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (activated && ref.current) {
      ref.current.play().catch(() => {});
    }
  }, [activated]);

  return (
    <video
      ref={ref}
      src={activated ? src : undefined}
      poster={poster}
      className={className}
      autoPlay={activated}
      loop
      muted
      playsInline
      preload="none"
    />
  );
}

export function Template1ClassicDoor({ wedding, isPreview }: Props) {
  const [doorOpen, setDoorOpen] = useState(Boolean(isPreview));
  const [doorRemoved, setDoorRemoved] = useState(Boolean(isPreview));
  const [burstActive, setBurstActive] = useState(false);
  const [introActive, setIntroActive] = useState(false);
  const [introFading, setIntroFading] = useState(false);
  const [introBuffering, setIntroBuffering] = useState(true);
  const [showSkip, setShowSkip] = useState(false);
  const [scratchStarted, setScratchStarted] = useState(false);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [flyingPlane, setFlyingPlane] = useState(false);
  const [toldEvents, setToldEvents] = useState<Record<number, boolean>>({});
  const [rsvpVisible, setRsvpVisible] = useState(false);

  // RSVP state
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState(true);
  const [guestCountInput, setGuestCountInput] = useState("1");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [rsvpResult, setRsvpResult] = useState<"idle" | "yes" | "no">("idle");
  const [whatsappLink, setWhatsappLink] = useState("");

  const introVideoRef = useRef<HTMLVideoElement | null>(null);
  const introDoneRef = useRef(false);
  const memoriesRef = useRef<HTMLDivElement | null>(null);
  const functionsRef = useRef<HTMLDivElement | null>(null);
  const functionCardRefs = useRef<(HTMLElement | null)[]>([]);
  const rsvpRef = useRef<HTMLElement | null>(null);
  const countdown = useCountdown(wedding.weddingDate);
  const { playing, play, toggle } = useBgMusic(
    wedding.musicUrl || "/assets/audio/sunehra.mp3?v=2"
  );

  useEffect(() => {
    if (isPreview) return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, [isPreview]);

  useEffect(() => {
    if (isPreview) return;
    const sealed = !doorRemoved || introActive;
    document.documentElement.style.overflow = sealed ? "hidden" : "";
    document.body.style.overflow = sealed ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [doorRemoved, introActive, isPreview]);

  const finishIntro = (fadeDuration = 1200) => {
    if (introDoneRef.current) return;
    introDoneRef.current = true;
    setIntroFading(true);
    window.setTimeout(() => {
      if (introVideoRef.current) {
        introVideoRef.current.pause();
      }
      setIntroActive(false);
      setIntroFading(false);
      setBurstActive(false);
    }, fadeDuration);
  };

  useEffect(() => {
    if (!introActive) return;
    const skipTimer = window.setTimeout(() => setShowSkip(true), 2500);
    const maxTimer = window.setTimeout(() => finishIntro(1200), 30000);
    const vid = introVideoRef.current;
    if (vid) {
      vid.play().catch(() => {});
    }
    return () => {
      window.clearTimeout(skipTimer);
      window.clearTimeout(maxTimer);
    };
  }, [introActive]);

  useEffect(() => {
    const timers: number[] = [];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.fnIdx);
          if (entry.isIntersecting && !Number.isNaN(idx)) {
            const t = window.setTimeout(() => {
              setToldEvents((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
            }, 600);
            timers.push(t);
          }
        });
      },
      { threshold: 0.25 }
    );
    functionCardRefs.current.forEach((el) => el && obs.observe(el));
    return () => {
      obs.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [wedding.events.length]);

  useEffect(() => {
    const el = rsvpRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRsvpVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const istParts = useMemo(() => {
    const d = new Date(wedding.weddingDate);
    if (Number.isNaN(d.getTime())) return null;
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const parts = fmt.formatToParts(d);
    const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
    const monthName = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      month: "long",
    }).format(d);
    return {
      dayNum: Number(get("day")),
      dd: get("day"),
      mm: get("month"),
      year: get("year"),
      monthName,
    };
  }, [wedding.weddingDate]);

  const dayMonthLabel = useMemo(() => {
    if (!istParts) return wedding.weddingDateDisplay;
    const day = istParts.dayNum;
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";
    return `${day}${suffix} ${istParts.monthName}`;
  }, [istParts, wedding.weddingDateDisplay]);

  const yearLabel = istParts ? istParts.year : "2027";

  const postmarkDate = useMemo(() => {
    if (!istParts) return "25 · 01 · 27";
    return `${istParts.dd} · ${istParts.mm} · ${istParts.year.slice(-2)}`;
  }, [istParts]);

  const directWhatsAppUrl = useMemo(() => {
    const digits = wedding.rsvpPhone.replace(/\D/g, "");
    const text = `Namaste! RSVP regarding ${wedding.groomName} & ${wedding.brideName}'s wedding.`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }, [wedding.rsvpPhone, wedding.groomName, wedding.brideName]);

  const handleOpenDoor = () => {
    if (doorOpen) return;
    setDoorOpen(true);
    setBurstActive(true);
    setIntroActive(true);
    introDoneRef.current = false;
    play();
    window.setTimeout(() => setDoorRemoved(true), 600);
  };

  const scrollFunctions = (dir: number) => {
    functionsRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  const handleGetDirections = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setFlyingPlane(true);
    const href = wedding.googleMapsUrl || "https://maps.google.com";
    window.setTimeout(() => {
      setFlyingPlane(false);
      window.open(href, "_blank", "noopener,noreferrer");
    }, 900);
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !phone.trim()) return;
    const parsedGuestCount = Math.max(
      1,
      Math.min(20, parseInt(guestCountInput, 10) || 1)
    );
    setSubmitting(true);
    try {
      const { whatsappUrl } = await submitWeddingRsvp({
        weddingId: wedding.id,
        coupleLabel: `${wedding.groomName} & ${wedding.brideName}`,
        rsvpPhone: wedding.rsvpPhone,
        guestName,
        phone,
        attending,
        guestCount: parsedGuestCount,
        message,
      });
      setWhatsappLink(whatsappUrl);
      setRsvpResult(attending ? "yes" : "no");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  };

  const heroVisible = Boolean(isPreview) || (doorRemoved && !introActive);
  const showMemories = Boolean(wedding.showMemories && wedding.galleryPhotos.length > 0);

  useEffect(() => {
    if (!showMemories) return;
    const track = memoriesRef.current;
    if (!track) return;

    const updateCoverflow = () => {
      const items = Array.from(track.children) as HTMLElement[];
      if (!items.length) return;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      items.forEach((item) => {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const n = itemCenter - trackCenter;
        const o = Math.min(1, Math.abs(n) / ((item.offsetWidth || 1) * 1.15));
        const scale = 1 - 0.32 * o;
        const rot = (n / (item.offsetWidth || 1)) * 6;
        const opacity = 1 - 0.45 * o;
        item.style.transform = `scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        item.style.opacity = opacity.toFixed(3);
        item.style.zIndex = String(Math.round(100 - o * 50));
      });
    };

    const centerIndex = Math.min(2, Math.max(0, Math.floor(wedding.galleryPhotos.length / 2)));
    const target = track.children[centerIndex] as HTMLElement | undefined;
    if (target) {
      track.scrollLeft =
        target.offsetLeft - track.clientWidth / 2 + target.offsetWidth / 2;
    }
    updateCoverflow();

    track.addEventListener("scroll", updateCoverflow, { passive: true });
    window.addEventListener("resize", updateCoverflow);
    return () => {
      track.removeEventListener("scroll", updateCoverflow);
      window.removeEventListener("resize", updateCoverflow);
    };
  }, [showMemories, wedding.galleryPhotos.length]);

  return (
    <div className="t1-root">
      {/* Intro Door */}
      {!doorRemoved && (
        <div className={`t1-door ${doorOpen ? "is-opening" : ""}`}>
          <img
            src="/assets/templates/t1/invite-door.webp?v=2"
            alt="Palace wedding entrance door"
            className="t1-door__img"
            fetchPriority="high"
            decoding="async"
          />
          <div className="t1-door__scrim" />
          <div className="t1-hearts t1-hearts--fixed">
            {HEARTS_DATA.map((h) => (
              <span
                key={h.id}
                className="t1-heart"
                style={
                  {
                    left: h.left,
                    fontSize: h.size,
                    opacity: h.opacity,
                    animationDuration: h.dur,
                    animationDelay: h.delay,
                    "--drift": h.drift,
                  } as React.CSSProperties
                }
              >
                <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
                  <path d={HEART_SVG_PATH} />
                </svg>
              </span>
            ))}
          </div>
          <div className="t1-door__cta">
            <button type="button" className="t1-invite-btn" onClick={handleOpenDoor}>
              <span>You are invited</span>
              <svg viewBox="0 0 24 24" className="t1-invite-btn__heart" aria-hidden="true">
                <path d={HEART_SVG_PATH} />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Heart Burst Explosion */}
      {burstActive && (
        <div className="t1-burst" aria-hidden="true">
          {BURST_DATA.map((b) => (
            <div
              key={b.id}
              className={`t1-burst__item t1-burst__item--${b.variant}`}
              style={
                {
                  left: b.left,
                  fontSize: b.size,
                  "--tx": b.tx,
                  "--rot": b.rot,
                  "--duration": b.dur,
                  "--delay": b.delay,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 24 24">
                <path d={HEART_SVG_PATH} />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Intro Opening Film */}
      {introActive && (
        <div
          className={`t1-intro ${introFading ? "is-fading" : ""}`}
          onClick={() => introVideoRef.current?.play().catch(() => {})}
        >
          <video
            ref={introVideoRef}
            src="/assets/templates/t1/intro-video.mp4?v=2"
            poster="/assets/templates/t1/invite-door.webp?v=2"
            muted
            playsInline
            autoPlay
            preload="metadata"
            onLoadedData={() => introVideoRef.current?.play().catch(() => {})}
            onCanPlay={() => introVideoRef.current?.play().catch(() => {})}
            onPlaying={() => {
              setIntroBuffering(false);
              setShowSkip(true);
            }}
            onWaiting={() => setIntroBuffering(true)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration && v.duration - v.currentTime <= 0.6) {
                finishIntro(1200);
              }
            }}
            onEnded={() => finishIntro(1200)}
            onError={() => finishIntro(500)}
          />
          {introBuffering && (
            <div className="t1-intro__loader">
              <div className="t1-intro__spinner" />
              <p className="t1-intro__progress">Loading the film…</p>
            </div>
          )}
          {showSkip && (
            <button
              type="button"
              className="t1-intro__skip"
              onClick={(e) => {
                e.stopPropagation();
                finishIntro(400);
              }}
            >
              Skip ›
            </button>
          )}
        </div>
      )}

      {/* Falling Petals */}
      {(heroVisible || scratchStarted) && (
        <div className="t1-petals">
          {(scratchRevealed
            ? PETALS_DATA
            : PETALS_DATA.slice(0, scratchStarted ? 12 : 7)
          ).map((p) => (
            <span
              key={p.id}
              className="t1-petal"
              style={{
                left: p.left,
                width: p.w,
                height: p.h,
                background: p.color,
                animationDuration: p.dur,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Floating Music Toggle */}
      <button
        type="button"
        data-music-toggle="true"
        aria-label={playing ? "Pause music" : "Play music"}
        className={`t1-music-toggle ${playing ? "is-playing" : ""}`}
        onClick={toggle}
      >
        {playing && <span className="t1-music-toggle__ring" />}
        <Music2 className="t1-music-toggle__disc" />
        {!playing && (
          <svg
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              width: "1.5rem",
              height: "1.5rem",
              pointerEvents: "none",
            }}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="4" y1="4" x2="20" y2="20" />
          </svg>
        )}
      </button>

      {/* Section 1: Hero Invite */}
      <main className={`t1-invite ${heroVisible ? "is-visible" : ""}`}>
        <div className="t1-invite__florals">
          <img
            src="/assets/templates/t1/invite-floral-vine.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="t1-invite__vine t1-invite__vine--left"
          />
          <img
            src="/assets/templates/t1/invite-floral-vine.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="t1-invite__vine t1-invite__vine--right"
          />
        </div>
        <div className="t1-glow-gold" />
        <div className="t1-glow-rose" />
        <div className="t1-hearts" aria-hidden="true">
          {HEARTS_DATA.slice(0, 14).map((h) => (
            <span
              key={`hero-${h.id}`}
              className="t1-heart"
              style={
                {
                  left: h.left,
                  fontSize: h.size,
                  opacity: h.opacity,
                  animationDuration: h.dur,
                  animationDelay: h.delay,
                  "--drift": h.drift,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 24 24">
                <path d={HEART_SVG_PATH} />
              </svg>
            </span>
          ))}
        </div>

        <div className="t1-invite__inner">
          {wedding.invocationTitle && (
            <div className="t1-invocation t1-reveal t1-reveal--1">
              <span className="t1-invocation__title">{wedding.invocationTitle}</span>
              {wedding.invocationShloka && (
                <p className="t1-invocation__shloka">{wedding.invocationShloka}</p>
              )}
            </div>
          )}

          <div className="t1-host-wrap t1-reveal t1-reveal--1">
            <p className="t1-eyebrow">{wedding.introEyebrow}</p>
            <p className="t1-host-sub">{wedding.introMessage}</p>
          </div>

          <div className="t1-reveal t1-reveal--2">
            <h1 className="t1-name">{wedding.groomName}</h1>
            {wedding.groomParents && <p className="t1-parents">{wedding.groomParents}</p>}
          </div>
          <div className="t1-amp t1-reveal t1-reveal--3">&amp;</div>
          <div className="t1-reveal t1-reveal--4">
            <h1 className="t1-name">{wedding.brideName}</h1>
            {wedding.brideParents && <p className="t1-parents">{wedding.brideParents}</p>}
          </div>
          <div className="t1-divider t1-reveal t1-reveal--5" />
          <p className="t1-knot t1-reveal t1-reveal--6">
            On <span>{wedding.weddingDateDisplay}</span>
          </p>

          <div className="t1-countdown t1-reveal t1-reveal--7">
            <div className="t1-countdown__cell">
              <div className="t1-countdown__val">{countdown.days}</div>
              <div className="t1-countdown__lbl">Days</div>
            </div>
            <div className="t1-countdown__cell">
              <div className="t1-countdown__val">{countdown.hours}</div>
              <div className="t1-countdown__lbl">Hours</div>
            </div>
            <div className="t1-countdown__cell">
              <div className="t1-countdown__val">{countdown.minutes}</div>
              <div className="t1-countdown__lbl">Minutes</div>
            </div>
            <div className="t1-countdown__cell">
              <div className="t1-countdown__val">{countdown.seconds}</div>
              <div className="t1-countdown__lbl">Seconds</div>
            </div>
          </div>

          <div className="t1-scroll-hint t1-reveal t1-reveal--8">
            <span>SCROLL DOWN</span>
            <span>↓</span>
          </div>
        </div>
      </main>

      {/* Section 2: Save the Date + Scratch Card */}
      <section className="t1-save-date">
        <img
          src={wedding.heroPhotoUrl || "/assets/templates/t1/save-the-date-bg.webp"}
          alt="Royal wedding courtyard"
          loading="lazy"
          decoding="async"
          className="t1-save-date__bg"
        />
        <div className="t1-save-date__scrim" />
        <div className="t1-save-date__inner">
          <p className="t1-save-date__eyebrow">Save the Date</p>
          <h2 className="t1-save-date__names">
            {wedding.groomName} &amp; {wedding.brideName}
          </h2>
          <div className="t1-scratch">
            <div className="t1-scratch__prize">
              <span className="t1-scratch__kicker">Tilak &amp; Shubh Vivah</span>
              <span className="t1-scratch__date">{dayMonthLabel}</span>
              <span className="t1-scratch__year">{yearLabel}</span>
            </div>
            <ScratchCanvas
              width={416}
              height={224}
              label="Scratch here"
              className="t1-scratch__foil"
              onFirstScratch={() => setScratchStarted(true)}
              onReveal={() => setScratchRevealed(true)}
            />
            {!scratchStarted && (
              <div className="t1-scratch__hand" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#4a3830"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 14a8 8 0 0 1-8 8" />
                  <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                  <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                  <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                  <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </div>
            )}
          </div>
          <p className="t1-save-date__hint">
            {scratchRevealed ? "See you there!" : "Scratch the golden card"}
          </p>
        </div>
      </section>

      {/* Section 3: Memories Carousel */}
      {showMemories && (
        <section className="t1-memories">
          <div className="t1-section-head">
            <p className="t1-eyebrow t1-eyebrow--wide">A glimpse of us</p>
            <h2 className="t1-section-title">
              Our memories before we create more memories
            </h2>
          </div>

          <div ref={memoriesRef} className="t1-memories__track">
            {wedding.galleryPhotos.map((photo, idx) => (
              <div
                key={`${photo.url}-${idx}`}
                className="t1-memories__item"
                onClick={(e) => {
                  e.currentTarget.scrollIntoView({
                    behavior: "smooth",
                    inline: "center",
                    block: "nearest",
                  });
                }}
              >
                <img
                  src={photo.url}
                  alt={photo.caption || `Memory ${idx + 1}`}
                  width={560}
                  height={840}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
            ))}
          </div>
          <p className="t1-memories__hint">Swipe or tap to explore</p>
        </section>
      )}

      {/* Section 4: Golden Moments / Wedding Functions */}
      <section className="t1-functions">
        <div className="t1-section-head">
          {wedding.eventsShloka && (
            <div className="t1-events-shloka">
              {wedding.eventsShlokaTitle && (
                <p className="t1-events-shloka__title">{wedding.eventsShlokaTitle}</p>
              )}
              <p className="t1-events-shloka__text">{wedding.eventsShloka}</p>
            </div>
          )}
          <p className="t1-eyebrow t1-eyebrow--wide">The celebrations</p>
          <h2 className="t1-section-title">{wedding.eventsTitle || "Golden Moments"}</h2>
        </div>

        <div className="t1-functions__wrap">
          <button
            type="button"
            className="t1-nav-arrow t1-nav-arrow--prev"
            aria-label="Previous event"
            onClick={() => scrollFunctions(-1)}
          >
            <ChevronLeft size={20} />
          </button>

          <div ref={functionsRef} className="t1-functions__track">
            {wedding.events.map((ev, i) => {
              const isVideo = Boolean(ev.mediaUrl && ev.mediaType === "video");
              const isImage = Boolean(ev.mediaUrl && ev.mediaType === "image");
              return (
                <article
                  key={ev.id || i}
                  ref={(el) => {
                    functionCardRefs.current[i] = el;
                  }}
                  data-fn-idx={i}
                  className={`t1-function ${toldEvents[i] ? "is-told" : ""}`}
                >
                  <div className="t1-function__frame">
                    {isVideo ? (
                      <LazyEventVideo
                        src={ev.mediaUrl!}
                        poster={ev.posterUrl}
                        className="t1-function__media"
                      />
                    ) : isImage ? (
                      <img
                        src={ev.mediaUrl}
                        alt={ev.name}
                        loading="lazy"
                        decoding="async"
                        className="t1-function__media t1-function__media--animated"
                      />
                    ) : (
                      <RitualIllustration motif={ev.motif} />
                    )}

                    <div
                      className={`t1-function__caption${
                        ev.motif === "tel"
                          ? " t1-function__caption--tel"
                          : ev.motif === "matra"
                          ? " t1-function__caption--matra"
                          : ""
                      }`}
                    >
                      <h3 className="t1-function__name">{ev.name}</h3>
                      {ev.dateLabel && (
                        <p className="t1-function__meta t1-function__date">{ev.dateLabel}</p>
                      )}
                      {ev.timeLabel && (
                        <p className="t1-function__meta t1-function__time">{ev.timeLabel}</p>
                      )}
                      {ev.venue && <p className="t1-function__venue">{ev.venue}</p>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="t1-nav-arrow t1-nav-arrow--next"
            aria-label="Next event"
            onClick={() => scrollFunctions(1)}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* Section 4: The Venue */}
      <section className="t1-venue">
        <img
          src={wedding.venuePhotoUrl || wedding.heroPhotoUrl || "/assets/templates/t1/save-the-date-bg.webp"}
          alt={wedding.venueName}
          loading="lazy"
          decoding="async"
          className="t1-venue__bg"
        />
        <div className="t1-venue__scrim" />
        <div className="t1-venue__inner">
          <p className="t1-eyebrow t1-eyebrow--wide">The venue</p>
          <h2 className="t1-section-title">
            We are waiting for you at {wedding.venueName}
          </h2>
          {wedding.venueAddress && (
            <p className="t1-venue__addr">{wedding.venueAddress}</p>
          )}
          <div className="t1-venue__map">
            <iframe
              title="Wedding Venue Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                wedding.venueEmbedQuery || wedding.venueName
              )}&z=15&output=embed`}
            />
          </div>
          <a
            href={wedding.googleMapsUrl || "#"}
            onClick={handleGetDirections}
            className="t1-directions"
          >
            <MapPin size={16} />
            <span>Get Directions</span>
          </a>
        </div>
      </section>

      {flyingPlane && (
        <div className="t1-plane-fly">
          <Plane size={42} />
        </div>
      )}

      {/* Section 5: RSVP via WhatsApp */}
      <section
        id="rsvp"
        ref={rsvpRef}
        className={`t1-rsvp ${rsvpVisible ? "is-visible" : ""}`}
      >
        <div className="t1-rsvp__glow-gold" />
        <div className="t1-rsvp__glow-rose" />
        <div className="t1-rsvp__inner">
          <div className="t1-rsvp-reveal">
            <p className="t1-eyebrow t1-eyebrow--wide">Be our guest</p>
            <h2 className="t1-section-title">Kindly respond</h2>
            <p
              style={{
                maxWidth: "28rem",
                fontSize: "0.95rem",
                color: "var(--t1-muted)",
                margin: "0.75rem auto 0",
              }}
            >
              {wedding.rsvpNote}
            </p>
          </div>

          <div className="t1-rsvp__card t1-rsvp-reveal t1-rsvp-reveal--card">
            <div className="t1-rsvp__head">
              ♥ {wedding.groomName} &amp; {wedding.brideName} ♥
            </div>
            <div className="t1-rsvp__form">
              {rsvpResult === "idle" ? (
                <form
                  onSubmit={handleRsvpSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
                >
                  <div className="t1-field">
                    <label>Your Name</label>
                    <input
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="t1-field">
                    <label>Phone Number</label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                    />
                  </div>
                  <div className="t1-field">
                    <label>Will You Attend?</label>
                    <div className="t1-toggle-pair">
                      <button
                        type="button"
                        className={`t1-toggle-btn ${attending ? "is-active" : ""}`}
                        onClick={() => setAttending(true)}
                      >
                        Joyfully yes
                      </button>
                      <button
                        type="button"
                        className={`t1-toggle-btn ${!attending ? "is-active" : ""}`}
                        onClick={() => setAttending(false)}
                      >
                        Regretfully no
                      </button>
                    </div>
                  </div>
                  {attending && (
                    <div className="t1-field">
                      <label>Number of Guests</label>
                      <div className="t1-stepper">
                        <button
                          type="button"
                          className="t1-stepper__btn"
                          aria-label="Decrease guests"
                          onClick={() =>
                            setGuestCountInput((prev) =>
                              String(Math.max(1, (parseInt(prev, 10) || 1) - 1))
                            )
                          }
                        >
                          −
                        </button>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          placeholder="1"
                          value={guestCountInput}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, "").slice(0, 2);
                            setGuestCountInput(digits);
                          }}
                          onBlur={() => {
                            const n = parseInt(guestCountInput, 10);
                            setGuestCountInput(
                              String(Number.isNaN(n) ? 1 : Math.max(1, Math.min(20, n)))
                            );
                          }}
                        />
                        <button
                          type="button"
                          className="t1-stepper__btn"
                          aria-label="Increase guests"
                          onClick={() =>
                            setGuestCountInput((prev) =>
                              String(Math.min(20, (parseInt(prev, 10) || 0) + 1))
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="t1-field">
                    <label>A Message for the Couple</label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your blessings & wishes..."
                    />
                  </div>
                  <button type="submit" disabled={submitting} className="t1-rsvp__submit">
                    <MessageCircle size={16} />
                    <span>
                      {submitting
                        ? "Opening WhatsApp..."
                        : attending
                        ? "Send RSVP on WhatsApp"
                        : "Send Regrets on WhatsApp"}
                    </span>
                  </button>

                  <div className="t1-direct-contact">
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t1-direct-link"
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp</span>
                    </a>
                    <span>·</span>
                    <a
                      href={`tel:+${wedding.rsvpPhone.replace(/\D/g, "")}`}
                      className="t1-direct-link"
                    >
                      <Phone size={14} />
                      <span>{wedding.rsvpPhoneDisplay}</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div style={{ textAlign: "center", padding: "1.75rem 0.75rem" }}>
                  {rsvpResult === "yes" && (
                    <Heart
                      size={40}
                      color="var(--t1-rose-400)"
                      fill="var(--t1-rose-400)"
                      style={{ margin: "0 auto 0.75rem" }}
                    />
                  )}
                  <h3
                    style={{
                      fontFamily: "var(--t1-script)",
                      fontSize: rsvpResult === "yes" ? "2.75rem" : "2.35rem",
                      color: "var(--t1-primary)",
                      margin: "0 0 0.5rem",
                    }}
                  >
                    {rsvpResult === "yes" ? (
                      "Thank you!"
                    ) : (
                      <>
                        You will be missed,{" "}
                        <em style={{ color: "var(--t1-gold)" }}>
                          {guestName.split(" ")[0]}
                        </em>
                      </>
                    )}
                  </h3>
                  <p style={{ color: "var(--t1-muted)", marginBottom: "1.25rem" }}>
                    {rsvpResult === "yes"
                      ? "Please tap below if WhatsApp did not open automatically to send your RSVP."
                      : "If your plans change, we would still love to celebrate with you."}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                      maxWidth: "20rem",
                      margin: "0 auto",
                    }}
                  >
                    {whatsappLink && (
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="t1-rsvp__submit"
                      >
                        <MessageCircle size={16} />
                        <span>Open WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="t1-toggle-btn"
                      onClick={() => setRsvpResult("idle")}
                    >
                      Edit / Send another response
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Postcard & Footer */}
      <section className="t1-thanks">
        <div className="t1-postcard">
          <div className="t1-postcard__paper">
            <div className="t1-postcard__message">
              <h2 className="t1-postcard__thanks">Thank You</h2>
              <p style={{ margin: 0, color: "var(--t1-fg)", lineHeight: 1.7 }}>
                {wedding.footerMessage}
              </p>
              <div className="t1-postcard__sign">
                With love,
                <span>
                  {wedding.groomName} &amp; {wedding.brideName}
                </span>
              </div>
            </div>

            <div className="t1-postcard__address">
              <div className="t1-stamps">
                <div className="t1-postmark">
                  <span>{wedding.venueCity || "Lucknow"}</span>
                  <strong>{postmarkDate}</strong>
                  <span>INDIA</span>
                </div>
                <div className="t1-stamp">
                  <div className="t1-stamp__inner">
                    <span>{wedding.groomName.charAt(0)}</span>
                    <span style={{ fontSize: "0.95rem", color: "var(--t1-gold)" }}>
                      &amp;
                    </span>
                    <span>{wedding.brideName.charAt(0)}</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="t1-postcard__to">To</div>
                <ul className="t1-postcard__lines">
                  <li>Our dear family</li>
                  <li>&amp; friends,</li>
                  <li>with all our love</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="t1-credit">
        A little piece of forever, crafted for {wedding.groomName} &amp; {wedding.brideName}.
      </footer>
    </div>
  );
}
