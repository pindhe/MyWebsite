"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Images,
  LayoutGrid,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Tv,
  X,
  ZoomIn,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  gallery,
  galleryFilters,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/config";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

const categoryLabel: Record<Exclude<GalleryCategory, "all">, string> = {
  events: "Event",
  meetings: "Meeting",
  stage: "Stage",
  portraits: "Portrait",
};

function LightboxModal({
  item,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  reduceMotion,
}: {
  item: GalleryItem;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  reduceMotion: boolean;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  if (!mounted) return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} fullscreen view`}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-3 backdrop-blur-xl sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        className="gallery-lightbox-close"
        aria-label="Close gallery"
        onClick={onClose}
      >
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="gallery-lightbox-nav gallery-lightbox-prev"
        aria-label="Previous photo"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        className="gallery-lightbox-nav gallery-lightbox-next"
        aria-label="Next photo"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
      >
        <ChevronRight className="h-6 w-6" />
      </button>
      <motion.figure
        key={item.id}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.25, ease: easeOut }}
        className="gallery-lightbox-frame"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-full w-full">
          <Image
            src={item.src}
            alt={item.title}
            fill
            priority
            sizes="90vw"
            className="object-contain"
          />
        </div>
        <figcaption className="gallery-lightbox-caption">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2CA46]">
            {index + 1} / {total} · {categoryLabel[item.category]} · {item.date}
          </p>
          <p className="mt-1 font-heading text-lg font-semibold text-white sm:text-xl">
            {item.title}
          </p>
          <p className="mt-1 text-sm text-neutral-300">{item.caption}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F2CA46]" />
              {item.place}
            </span>
            <span>{item.tags.map((tag) => `#${tag}`).join(" · ")}</span>
          </div>
        </figcaption>
      </motion.figure>
    </motion.div>,
    document.body
  );
}

function Showcase({
  items,
  item,
  index,
  total,
  autoplay,
  onToggleAutoplay,
  onSelectIndex,
  onPrev,
  onNext,
  onOpen,
  reduceMotion,
}: {
  items: GalleryItem[];
  item: GalleryItem;
  index: number;
  total: number;
  autoplay: boolean;
  onToggleAutoplay: () => void;
  onSelectIndex: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpen: () => void;
  reduceMotion: boolean;
}) {
  const thumbStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const activeBtn = strip.querySelector<HTMLButtonElement>(`[data-thumb-idx="${index}"]`);
    activeBtn?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [index]);

  return (
    <div className="space-y-4">
      <div className="gallery-showcase">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photo"
          className="gallery-showcase-side-arrow left-3 hidden xl:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next photo"
          className="gallery-showcase-side-arrow right-3 hidden xl:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="grid gap-0 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={onOpen}
              className="gallery-showcase-media group"
              aria-label={`Open ${item.title}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  className="absolute inset-0"
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: easeOut }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width:1024px) 100vw, 58vw"
                    className={cn(
                      "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                      item.portrait ? "object-top" : "object-center"
                    )}
                  />
                </motion.div>
              </AnimatePresence>
              <span className="gallery-showcase-zoom">
                <ZoomIn className="h-4 w-4 text-[#F2CA46]" />
                View fullscreen
              </span>
            </button>

            <div className="flex items-center justify-between gap-3 px-4 py-4 lg:hidden">
              <button type="button" onClick={onPrev} className="gallery-nav-btn">
                <ChevronLeft className="h-4 w-4" />
                Back
              </button>
              <span className="font-mono text-xs font-medium tabular-nums theme-text-muted">
                {index + 1} / {total}
              </span>
              <button
                type="button"
                onClick={onNext}
                className="gallery-nav-btn gallery-nav-btn-primary"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-[var(--border-default)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: 0.3, ease: easeOut }}
                className="flex h-full flex-col"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  {item.featured && (
                    <span className="gallery-badge-featured">Milestone</span>
                  )}
                  <span className="gallery-badge">{categoryLabel[item.category]}</span>
                  <span className="ml-auto font-mono text-xs font-semibold tabular-nums theme-text-muted">
                    {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-[1.75rem]">
                  {item.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm theme-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 gold-accent-text" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 gold-accent-text" />
                    {item.place}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed theme-text-secondary sm:text-base">
                  {item.caption}
                </p>

                <p className="mt-5 text-xs font-medium theme-text-muted">
                  {item.tags.map((tag) => `#${tag}`).join(" · ")}
                </p>

                {/* Quick Controls */}
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onOpen}
                    className="btn-outline !h-9 !px-3.5 text-xs"
                  >
                    <Maximize2 className="h-3.5 w-3.5 gold-accent-text" />
                    Inspect Fullscreen
                  </button>
                  <button
                    type="button"
                    onClick={onToggleAutoplay}
                    aria-pressed={autoplay}
                    className={cn(
                      "btn-outline !h-9 !px-3.5 text-xs",
                      autoplay && "!border-[#F2CA46] !text-[var(--text-primary)]"
                    )}
                  >
                    {autoplay ? (
                      <>
                        <Pause className="h-3.5 w-3.5 gold-accent-text" />
                        Pause Slideshow
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 gold-accent-text" />
                        Auto-Play
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-auto hidden items-center justify-between gap-3 pt-8 lg:flex">
                  <button type="button" onClick={onPrev} className="gallery-nav-btn">
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>
                  <span className="font-mono text-xs font-medium tabular-nums theme-text-muted">
                    {index + 1} of {total}
                  </span>
                  <button
                    type="button"
                    onClick={onNext}
                    className="gallery-nav-btn gallery-nav-btn-primary"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Interactive Thumbnail Filmstrip */}
      {items.length > 1 && (
        <div
          ref={thumbStripRef}
          aria-label="Gallery thumbnails"
          className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-none"
        >
          {items.map((entry, idx) => {
            const active = idx === index;
            return (
              <button
                key={entry.id}
                type="button"
                data-thumb-idx={idx}
                onClick={() => onSelectIndex(idx)}
                aria-label={`View ${entry.title}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "group relative flex w-32 shrink-0 flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 sm:w-36",
                  active
                    ? "border-[#F2CA46] bg-[var(--bg-elevated)] ring-2 ring-[#F2CA46]/35"
                    : "border-[var(--border-default)] bg-[var(--bg-elevated)] opacity-75 hover:border-[#F2CA46]/50 hover:opacity-100"
                )}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={entry.src}
                    alt={entry.title}
                    fill
                    sizes="160px"
                    className={cn(
                      "object-cover transition-transform duration-300 group-hover:scale-105",
                      entry.portrait ? "object-top" : "object-center"
                    )}
                  />
                  <span className="absolute bottom-1 right-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-white">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="px-2.5 py-2">
                  <p className="truncate text-[11px] font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </p>
                  <p className="truncate text-[10px] theme-text-muted">{entry.year}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Gallery() {
  const reduceMotion = Boolean(useReducedMotion());
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const [viewMode, setViewMode] = useState<"spotlight" | "grid">("spotlight");
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  const counts = useMemo(() => {
    const next: Partial<Record<GalleryCategory, number>> = { all: gallery.length };
    for (const item of gallery) {
      next[item.category] = (next[item.category] ?? 0) + 1;
    }
    return next;
  }, []);

  const milestoneCount = useMemo(
    () => gallery.filter((item) => item.featured).length,
    []
  );

  const items = useMemo(
    () => (filter === "all" ? gallery : gallery.filter((item) => item.category === filter)),
    [filter]
  );

  const total = items.length;
  const safeIndex = total === 0 ? 0 : Math.min(index, total - 1);
  const current = total === 0 ? null : items[safeIndex];

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (total === 0 ? 0 : (i + dir + total) % total));
    },
    [total]
  );

  const selectFilter = (option: GalleryCategory) => {
    setFilter(option);
    setIndex(0);
  };

  useEffect(() => {
    if (!autoplay || lightbox || viewMode !== "spotlight" || total <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoplay, lightbox, viewMode, total]);

  const openGridItem = (idx: number) => {
    setIndex(idx);
    setLightbox(true);
  };

  return (
    <section id="gallery" className="section-padding section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Gallery"
          title="Moments & Milestones"
          subtitle="A visual journal of hackathons, stage talks, leadership meetings, book launches, and community milestones in Hargeisa."
        />

        {/* Summary Milestone KPIs */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Images, label: "Captured Moments", value: `${gallery.length}` },
            { icon: Award, label: "Key Milestones", value: `${milestoneCount}` },
            { icon: Sparkles, label: "Categories", value: `${galleryFilters.length - 1}` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="glass-card flex items-center gap-3.5 p-4 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2CA46] text-black">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-heading text-xl font-bold tabular-nums text-[var(--text-primary)]">
                  {value}
                </p>
                <p className="text-xs font-medium theme-text-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Category Filter Bar + View Switcher */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <LayoutGroup id="gallery-category-filter">
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1.5">
              {galleryFilters.map((option) => {
                const active = filter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => selectFilter(option.id)}
                    className={cn(
                      "filter-chip relative isolate !py-1.5",
                      active
                        ? "text-black"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active && !reduceMotion && (
                      <motion.span
                        layoutId="pindhe-gallery-filter"
                        className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {active && reduceMotion && (
                      <span className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]" />
                    )}
                    {option.label}
                    <span className="ml-1.5 tabular-nums opacity-70">
                      ({counts[option.id] ?? 0})
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* View Mode Toggle: Spotlight vs All Grid */}
          <div className="inline-flex self-start rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("spotlight")}
              className={cn(
                "tap-fast inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
                viewMode === "spotlight"
                  ? "bg-[#F2CA46] text-black"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <Tv className="h-3.5 w-3.5" />
              Spotlight
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "tap-fast inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
                viewMode === "grid"
                  ? "bg-[#F2CA46] text-black"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              All Moments ({total})
            </button>
          </div>
        </div>

        {/* Main Gallery View */}
        {!current ? (
          <div className="glass-card p-10 text-center theme-text-muted">
            No photos in this category yet.
          </div>
        ) : viewMode === "spotlight" ? (
          <Showcase
            items={items}
            item={current}
            index={safeIndex}
            total={total}
            autoplay={autoplay}
            onToggleAutoplay={() => setAutoplay((v) => !v)}
            onSelectIndex={(idx) => setIndex(idx)}
            onPrev={() => go(-1)}
            onNext={() => go(1)}
            onOpen={() => setLightbox(true)}
            reduceMotion={reduceMotion}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.015 }}
                transition={{
                  duration: 0.36,
                  delay: reduceMotion ? 0 : Math.min(idx * 0.04, 0.24),
                  ease: easeOut,
                }}
                onClick={() => openGridItem(idx)}
                className="gallery-card group flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CA46]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className={cn(
                      "object-cover transition-transform duration-500 ease-out group-hover:scale-105",
                      item.portrait ? "object-top" : "object-center"
                    )}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    {item.featured && (
                      <span className="gallery-badge-featured">Milestone</span>
                    )}
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/75 text-[#F2CA46] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs theme-text-muted">
                    <span className="font-semibold gold-accent-text">
                      {categoryLabel[item.category]}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[#F2CA46]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed theme-text-muted">
                    {item.caption}
                  </p>
                  <p className="mt-auto pt-3 flex items-center gap-1.5 text-xs theme-text-secondary">
                    <MapPin className="h-3.5 w-3.5 shrink-0 gold-accent-text" />
                    <span className="truncate">{item.place}</span>
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        <AnimatePresence>
          {lightbox && current && (
            <LightboxModal
              item={current}
              index={safeIndex}
              total={total}
              onClose={() => setLightbox(false)}
              onPrev={() => go(-1)}
              onNext={() => go(1)}
              reduceMotion={reduceMotion}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
