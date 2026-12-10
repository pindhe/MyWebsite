"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Download,
  Mail,
  Github,
  Linkedin,
  MessageCircle,
  Handshake,
  MapPin,
  ChevronDown,
  Briefcase,
  FolderKanban,
  Star,
  Clock,
  ArrowRight,
  Heart,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { HeroBackground } from "@/components/effects/HeroBackground";
import { CVLink } from "@/components/ui/CVLink";

function JoinPindhe({ initialCount }: { initialCount: number }) {
  const [count, setCount] = useState(initialCount);
  const [tapCount, setTapCount] = useState(0);
  const [bursts, setBursts] = useState<{ id: number }[]>([]);
  const pending = useRef(0);
  const flushing = useRef(false);
  const channelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (typeof BroadcastChannel !== "undefined") {
      try {
        const ch = new BroadcastChannel("pindhe-joins");
        channelRef.current = ch;
        ch.onmessage = (event: MessageEvent<{ count?: number }>) => {
          const incoming = event.data?.count;
          if (!cancelled && typeof incoming === "number" && incoming > 0) {
            setCount((current) => Math.max(current, incoming));
          }
        };
      } catch {
        /* ignore BroadcastChannel errors */
      }
    }

    const load = async () => {
      if (pending.current > 0 || flushing.current) return;
      try {
        const res = await fetch("/api/joins", { cache: "no-store" });
        const data = (await res.json()) as { count?: number };
        if (!cancelled && typeof data.count === "number") {
          setCount((current) => Math.max(current, data.count ?? 0));
        }
      } catch {
        /* keep current */
      }
    };

    const onFocusOrVisible = () => {
      if (document.visibilityState === "visible") {
        void load();
      }
    };

    void load();
    const timer = window.setInterval(load, 2000);
    window.addEventListener("focus", onFocusOrVisible);
    document.addEventListener("visibilitychange", onFocusOrVisible);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocusOrVisible);
      document.removeEventListener("visibilitychange", onFocusOrVisible);
      channelRef.current?.close();
      channelRef.current = null;
    };
  }, []);

  const playBurst = () => {
    const id = Date.now() + Math.random();
    setBursts((current) => [...current.slice(-6), { id }]);
    window.setTimeout(() => {
      setBursts((current) => current.filter((burst) => burst.id !== id));
    }, 900);
  };

  const flushJoins = async () => {
    if (flushing.current) return;
    flushing.current = true;
    try {
      while (pending.current > 0) {
        const add = pending.current;
        pending.current = 0;
        try {
          const res = await fetch("/api/joins", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ add }),
          });
          const data = (await res.json()) as { count?: number };
          if (!res.ok) {
            pending.current += add;
            break;
          }
          if (typeof data.count === "number") {
            const nextCount = data.count;
            setCount((current) => Math.max(current, nextCount));
            channelRef.current?.postMessage({ count: nextCount });
          }
        } catch {
          pending.current += add;
          break;
        }
      }
    } catch {
      /* keep optimistic total */
    } finally {
      flushing.current = false;
      if (pending.current > 0) {
        void flushJoins();
      }
    }
  };

  const onLove = () => {
    playBurst();
    setTapCount((t) => t + 1);
    setCount((n) => {
      const next = n + 1;
      channelRef.current?.postMessage({ count: next });
      return next;
    });
    pending.current += 1;
    void flushJoins();
  };

  return (
    <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-elevated)] px-4 py-3 shadow-sm">
      <button
        type="button"
        onClick={onLove}
        aria-label="Tap to love and support Pindhe (+1)"
        className={cn(
          "tap-fast relative flex h-11 items-center gap-2 rounded-xl border px-4 text-xs font-bold transition-all duration-150",
          tapCount > 0
            ? "border-[#F2CA46] bg-[#F2CA46] text-black shadow-md"
            : "border-[#F2CA46]/50 bg-[#F2CA46]/15 text-[var(--text-primary)] hover:bg-[#F2CA46] hover:text-black"
        )}
      >
        <Heart
          className={cn("h-4 w-4 transition-transform duration-150", tapCount > 0 && "scale-110")}
          fill={tapCount > 0 ? "currentColor" : "none"}
        />
        <span>Love +1</span>
        {bursts.map((burst) => (
          <span key={burst.id} className="hero-love-plus" aria-hidden>
            +1
          </span>
        ))}
      </button>

      <div className="pr-1">
        <p className="font-heading text-sm font-bold leading-tight text-[var(--text-primary)] sm:text-base">
          <motion.span
            key={count}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
            className="inline-block font-mono tabular-nums gold-accent-text"
          >
            {count.toLocaleString()}+
          </motion.span>{" "}
          love Pindhe
        </p>
        <p className="mt-0.5 text-[11px] font-medium theme-text-muted">
          {tapCount > 0
            ? `Thanks! You added +${tapCount} — tap again to add more`
            : "Tap to send love · synced across devices"}
        </p>
      </div>
    </div>
  );
}

const socials = [
  { icon: Github, href: siteConfig.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn" },
  { icon: MessageCircle, href: siteConfig.whatsapp, label: "WhatsApp" },
  { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
];

const statIcons = [Briefcase, FolderKanban, Star, Clock];

function useTypewriter(words: string[], enabled: boolean) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(enabled ? "" : (words[0] ?? ""));
  const [phase, setPhase] = useState<"typing" | "deleting">("typing");

  useEffect(() => {
    if (!enabled) {
      setDisplayText(words[0] ?? "");
      return;
    }

    const role = words[roleIndex] ?? "";

    if (phase === "typing") {
      if (displayText.length < role.length) {
        const timer = setTimeout(
          () => setDisplayText(role.slice(0, displayText.length + 1)),
          70
        );
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(() => setPhase("deleting"), 2200);
      return () => clearTimeout(timer);
    }

    if (displayText.length > 0) {
      const timer = setTimeout(
        () => setDisplayText(displayText.slice(0, -1)),
        32
      );
      return () => clearTimeout(timer);
    }

    setRoleIndex((i) => (i + 1) % words.length);
    setPhase("typing");
  }, [displayText, phase, roleIndex, words, enabled]);

  return displayText;
}

function AnimatedCounter({
  target,
  suffix = "",
  reduceMotion,
}: {
  target: number;
  suffix?: string;
  reduceMotion: boolean | null;
}) {
  const [count, setCount] = useState(reduceMotion ? target : 0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reduceMotion || !started) return;
    const duration = 1800;
    const steps = 48;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, started, reduceMotion]);

  if (reduceMotion) {
    return (
      <span className="tabular-nums">
        {target}
        {suffix}
      </span>
    );
  }

  return (
    <motion.span
      className="tabular-nums"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => setStarted(true)}
    >
      {count}
      {suffix}
    </motion.span>
  );
}

export function Hero({ initialJoinCount = 22 }: { initialJoinCount?: number }) {
  const reduceMotion = useReducedMotion();
  const displayText = useTypewriter(siteConfig.roles, !reduceMotion);

  return (
    <section
      id="home"
      className="hero-cinematic relative isolate flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-28 sm:pb-32"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5 text-xs font-medium">
              <span className="font-semibold uppercase tracking-[0.18em] gold-accent-text">
                {siteConfig.hero.greeting}
              </span>
              <span className="theme-text-muted" aria-hidden>·</span>
              <span className="inline-flex items-center gap-1 theme-text-secondary">
                <MapPin className="h-3.5 w-3.5 gold-accent-text" />
                {siteConfig.location}
              </span>
              <span className="theme-text-muted" aria-hidden>·</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#16A34A]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden />
                {siteConfig.hero.availability}
              </span>
            </div>

            <h1 className="font-display text-[2.75rem] font-bold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]">
              Nour H.{" "}
              <span className="gold-accent-text">Pindhe</span>
            </h1>

            <p className="sr-only">{siteConfig.roles.join(", ")}</p>
            <div
              className="mt-4 flex min-h-[2.4rem] items-center font-heading text-xl font-semibold sm:text-2xl lg:text-[1.65rem]"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="text-[var(--text-primary)]">{displayText}</span>
              <span className="hero-caret ml-1 inline-block h-6 w-[2.5px] bg-[#F2CA46] sm:h-7" />
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed theme-text-secondary sm:text-lg">
              {siteConfig.bio}
            </p>
            <p className="mt-2.5 text-sm font-semibold tracking-wide gold-accent-text">
              {siteConfig.hero.focus}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CVLink className="btn-primary">
                <Download className="h-4 w-4" />
                Download CV
              </CVLink>
              <a href="#contact" data-hire-flight className="btn-outline">
                <Handshake className="h-4 w-4" />
                Hire me
              </a>
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-1.5 px-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[#F2CA46] whitespace-nowrap shrink-0"
              >
                View work
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[#F2CA46] hover:bg-[#F2CA46] hover:text-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <JoinPindhe initialCount={initialJoinCount} />
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden w-full max-w-md justify-center lg:flex lg:max-w-none"
          >
            <div className="relative">
              <div className="spin-slow absolute -inset-5 rounded-[2rem] border border-dashed border-[#F2CA46]/30" />

              <div className="hero-portrait-ring relative shadow-2xl">
                <div className="relative aspect-[4/5] w-72 overflow-hidden rounded-[1.35rem] bg-black sm:w-80 lg:w-[22rem]">
                  <Image
                    src={siteConfig.profileImage}
                    alt={siteConfig.name}
                    fill
                    priority
                    quality={90}
                    sizes="(max-width:768px) 288px, 352px"
                    className="object-cover object-[center_22%] grayscale contrast-[1.08]"
                  />
                  <div className="hero-portrait-shade absolute inset-0" />
                  <div className="absolute inset-x-0 bottom-0 hidden p-5 lg:block">
                    <p className="font-heading text-lg font-bold text-white">
                      {siteConfig.hero.displayName}
                    </p>
                    <p className="text-sm font-medium text-[#F2CA46]">{siteConfig.roles[0]}</p>
                  </div>
                </div>
              </div>

              <div className="hero-float-sm absolute -bottom-3 -right-3 hidden items-center gap-2 rounded-xl border border-white/15 bg-black px-4 py-2.5 text-xs font-semibold text-white shadow-xl lg:flex">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden />
                <span>{siteConfig.hero.availability}</span>
              </div>

              <div className="hero-float-lg absolute -left-6 top-8 hidden rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#171717] shadow-xl dark:border-white/15 dark:bg-[#1A1A1A] dark:text-white sm:block">
                <p className="text-[11px] font-medium text-[#777777] dark:text-neutral-400">Experience</p>
                <p className="font-heading text-lg font-bold tabular-nums text-[#171717] dark:text-[#F2CA46]">
                  {siteConfig.stats[0].value}
                  {siteConfig.stats[0].suffix} Years
                </p>
              </div>

              <div className="hero-float-sm absolute -right-5 top-16 hidden rounded-xl border border-[#F2CA46]/40 bg-black px-3.5 py-2 text-xs font-semibold text-[#F2CA46] shadow-lg sm:block">
                {siteConfig.hero.stack[0]}
              </div>
              <div className="hero-float-lg absolute bottom-24 -left-5 hidden rounded-xl border border-white/15 bg-black px-3.5 py-2 text-xs font-semibold text-white shadow-lg sm:block">
                {siteConfig.hero.stack[3]}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4"
        >
          {siteConfig.stats.map((stat, i) => {
            const Icon = statIcons[i] ?? Briefcase;
            return (
              <div
                key={stat.label}
                className="group glass-card flex min-w-0 items-center gap-3.5 p-4 sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2CA46] text-black transition-transform duration-150 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-xl font-bold tabular-nums text-[var(--text-primary)] sm:text-2xl">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      reduceMotion={reduceMotion}
                    />
                  </p>
                  <p className="text-xs leading-tight theme-text-muted sm:text-sm">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <a
        href="#about"
        className="scroll-hint tap-fast absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 theme-text-muted hover:text-[#F2CA46]"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-4 w-4" />
      </a>
    </section>
  );
}
