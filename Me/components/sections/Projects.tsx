"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "framer-motion";
import {
  ExternalLink,
  Github,
  Search,
  FolderOpen,
  Check,
  Star,
  Globe,
  ThumbsUp,
  Heart,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Cpu,
  Layers,
  Share2,
  Calendar,
  UserCheck,
  LayoutGrid,
  AppWindow,
  Smartphone,
  Brain,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectThumbnail } from "@/components/ui/ProjectThumbnail";
import {
  projects,
  projectFilters,
  githubReposUrl,
  type Project,
  type ProjectCategory,
} from "@/lib/config";
import type {
  ProjectReactionCounts,
  ReactionStoreMap,
  ReactionType,
} from "@/lib/project-reactions-store";
import { cn } from "@/lib/utils";

const FEATURED_REPOS = ["Duco_Wanag", "ATU-EVENTS", "Pindhe-SMS", "Garaad-AI", "ilmaCader", "Tanaad-College"];
const REACTION_STORAGE_KEY = "pindhe-project-reactions-v1";

type UserReactionState = Record<string, { like?: boolean; love?: boolean }>;

const liveCount = projects.filter((p) => p.liveUrl).length;

const filterIconMap: Partial<Record<ProjectCategory, LucideIcon>> = {
  all: LayoutGrid,
  webapp: AppWindow,
  website: Globe,
  mobile: Smartphone,
  ai: Brain,
};

const easeOut = [0.22, 1, 0.36, 1] as const;

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.02 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.97,
    transition: { duration: 0.18 },
  },
};

function ProjectDetailModal({
  project,
  index,
  total,
  image,
  counts,
  liked,
  loved,
  onReact,
  onClose,
  onPrev,
  onNext,
}: {
  project: Project;
  index: number;
  total: number;
  image?: string;
  counts: ProjectReactionCounts;
  liked: boolean;
  loved: boolean;
  onReact: (repo: string, type: ReactionType) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [burst, setBurst] = useState<{ type: ReactionType; key: number } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  const triggerReaction = (type: ReactionType) => {
    const isAdding = type === "like" ? !liked : !loved;
    if (isAdding) setBurst({ type, key: Date.now() });
    onReact(project.repo, type);
  };

  const handleShare = async () => {
    const shareUrl = project.liveUrl ?? project.github;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  if (!mounted) return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        key={project.repo}
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#F2CA46]/35 bg-[var(--bg-elevated)] shadow-2xl lg:grid lg:grid-cols-12"
      >
        {/* Top Floating Controls */}
        <div className="absolute right-4 top-4 z-30 flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-xl border border-[var(--border-default)] bg-black/80 px-2 py-1 text-xs font-semibold text-white backdrop-blur-md sm:flex">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors hover:bg-[#F2CA46] hover:text-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-1.5 font-mono text-[11px] tabular-nums text-neutral-300">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors hover:bg-[#F2CA46] hover:text-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="tap-fast flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-default)] bg-black/85 text-white backdrop-blur-md transition-colors hover:border-[#F2CA46] hover:bg-[#F2CA46] hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* LEFT SLIDE — Large Project Image */}
        <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden bg-black sm:min-h-[320px] lg:col-span-6 lg:min-h-[520px]">
          <ProjectThumbnail
            title={project.title}
            repo={project.repo}
            category={project.category}
            language={project.language}
            tech={project.tech}
            image={image ?? project.image}
            className="absolute inset-0 h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/45" />

          {/* Top-left badges on image */}
          <div className="relative z-10 flex flex-wrap items-center gap-2 p-5">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2CA46] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black shadow">
              <Sparkles className="h-3 w-3" />
              {project.groupLabel}
            </span>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#16A34A]/60 bg-black/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden />
                Live Deploy
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">
              <Star className="h-3 w-3 fill-[#F2CA46] text-[#F2CA46]" />
              {project.stars}
            </span>
          </div>

          {/* Bottom repo strip on image */}
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6">
            <div>
              <p className="font-mono text-xs font-semibold text-[#F2CA46]">
                github.com/pindhe/{project.repo}
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs text-neutral-300">
                <span>{project.language}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                  <Calendar className="h-3 w-3 text-[#F2CA46]" />
                  {project.updated}
                </span>
              </p>
            </div>
            {/* Mobile prev/next */}
            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/80 text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/80 text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SLIDE — Full Project Info + Bottom Action Dock */}
        <div className="flex flex-col justify-between overflow-y-auto p-5 sm:p-8 lg:col-span-6">
          <div className="pr-2 sm:pr-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider gold-accent-text">
              <UserCheck className="h-3.5 w-3.5" />
              <span>{project.role}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 font-heading text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed theme-text-secondary sm:text-[15px]">
              {project.description}
            </p>

            {/* Architecture Note */}
            <div className="mt-5 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-base)] p-4">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider gold-accent-text">
                <Cpu className="h-3.5 w-3.5" />
                System Architecture
              </p>
              <p className="mt-1.5 text-xs leading-relaxed theme-text-secondary sm:text-sm">
                {project.architecture}
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-5">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider theme-text-muted">
                Key Features
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-xs leading-snug text-[var(--text-primary)] sm:text-sm"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 gold-accent-text" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-5">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider theme-text-muted">
                <Layers className="h-3.5 w-3.5 gold-accent-text" />
                Tech Stack
              </p>
              <p className="text-xs font-semibold tracking-wide text-[var(--text-primary)] sm:text-sm">
                {project.tech.join(" · ")}
              </p>
            </div>
          </div>

          {/* BOTTOM FOOTER DOCK — Like, Love, GitHub, Live Demo & Share */}
          <div className="mt-6 border-t border-[var(--border-default)] pt-5">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Like */}
              <button
                type="button"
                onClick={() => triggerReaction("like")}
                aria-pressed={liked}
                className={cn(
                  "tap-fast relative inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-all duration-150",
                  liked
                    ? "border-[#F2CA46] bg-[#F2CA46]/15 text-[#8F6800] dark:text-[#F2CA46]"
                    : "border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] hover:border-[#F2CA46]"
                )}
              >
                <ThumbsUp
                  className={cn(
                    "h-4 w-4",
                    liked && "fill-[#F2CA46]/30 text-[#8F6800] dark:text-[#F2CA46]"
                  )}
                />
                <span>Like</span>
                <span className="font-mono tabular-nums">{counts.like}</span>
                {burst?.type === "like" && (
                  <span key={burst.key} className="hero-love-plus" aria-hidden>
                    +1
                  </span>
                )}
              </button>

              {/* Love */}
              <button
                type="button"
                onClick={() => triggerReaction("love")}
                aria-pressed={loved}
                className={cn(
                  "tap-fast relative inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-all duration-150",
                  loved
                    ? "border-[#E11D48]/60 bg-[#E11D48]/15 text-[#BE123C] dark:text-[#FB7185]"
                    : "border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] hover:border-[#E11D48]/60"
                )}
              >
                <Heart
                  className={cn("h-4 w-4", loved && "fill-[#E11D48] text-[#E11D48]")}
                />
                <span>Love</span>
                <span className="font-mono tabular-nums">{counts.love}</span>
                {burst?.type === "love" && (
                  <span key={burst.key} className="hero-love-plus !text-[#E11D48]" aria-hidden>
                    +1
                  </span>
                )}
              </button>

              {/* Share / Copy Link */}
              <button
                type="button"
                onClick={() => void handleShare()}
                aria-label="Copy project link"
                className="btn-outline !h-10 !px-3.5 text-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    Share
                  </>
                )}
              </button>

              {/* GitHub */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  project.liveUrl ? "btn-dark !h-10 !px-4 text-xs" : "btn-primary !h-10 flex-1 !px-4 text-xs"
                )}
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              {/* Live Demo */}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !h-10 flex-1 !px-4 text-xs"
                >
                  <Globe className="h-4 w-4" />
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

function ProjectCard({
  project,
  index,
  image,
  featured = false,
  reduceMotion,
  counts,
  liked,
  loved,
  onReact,
  onOpen,
}: {
  project: Project;
  index: number;
  image?: string;
  featured?: boolean;
  reduceMotion: boolean | null;
  counts: ProjectReactionCounts;
  liked: boolean;
  loved: boolean;
  onReact: (repo: string, type: ReactionType) => void;
  onOpen: (repo: string) => void;
}) {
  const [burst, setBurst] = useState<{ type: ReactionType; key: number } | null>(null);

  const triggerReaction = (e: React.MouseEvent, type: ReactionType) => {
    e.stopPropagation();
    const isAdding = type === "like" ? !liked : !loved;
    if (isAdding) setBurst({ type, key: Date.now() });
    onReact(project.repo, type);
  };

  return (
    <motion.article
      variants={reduceMotion ? undefined : itemVariants}
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      whileHover={reduceMotion ? undefined : { y: -5, scale: 1.018 }}
      whileTap={reduceMotion ? undefined : { scale: 0.992 }}
      transition={{
        duration: 0.38,
        delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.25),
        ease: easeOut,
        scale: { type: "spring", stiffness: 320, damping: 24 },
        y: { type: "spring", stiffness: 320, damping: 24 },
      }}
      onClick={() => onOpen(project.repo)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project.repo);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open full details for ${project.title}`}
      className={cn(
        "project-card group relative flex cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CA46]",
        featured && "ring-1 ring-[#F2CA46]/35"
      )}
    >
      {/* Preview Media */}
      <div className="project-media relative h-52 overflow-hidden sm:h-56">
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <ProjectThumbnail
            title={project.title}
            repo={project.repo}
            category={project.category}
            language={project.language}
            tech={project.tech}
            image={image ?? project.image}
            className="h-full w-full"
          />
        </div>
        <div className="project-media-shade" />

        <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#F2CA46] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black shadow-sm">
            {project.groupLabel}
          </span>
          {project.stars > 0 && (
            <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/80 px-2 py-1 text-[10px] font-semibold tabular-nums text-white backdrop-blur-sm">
              <Star className="h-3 w-3 fill-[#F2CA46] text-[#F2CA46]" />
              {project.stars}
            </span>
          )}
        </div>

        {project.liveUrl && (
          <span className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-md border border-[#16A34A]/50 bg-black/80 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden />
            Live
          </span>
        )}

        <div className="project-media-cta">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2CA46] px-3.5 py-2 text-xs font-semibold text-black shadow-md">
            <Maximize2 className="h-3.5 w-3.5" />
            Inspect Project
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs theme-text-muted">
          <span className="font-medium">
            {project.groupLabel} · {project.language}
          </span>
          <span className="font-mono text-[11px] tabular-nums">{project.updated}</span>
        </div>

        <h3 className="font-heading text-lg font-bold leading-snug text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[#F2CA46] dark:group-hover:text-[#F2CA46]">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed theme-text-muted">
          {project.description}
        </p>

        <ul className="mt-3.5 space-y-1.5">
          {project.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs theme-text-secondary">
              <Check className="h-3.5 w-3.5 shrink-0 gold-accent-text" />
              {f}
            </li>
          ))}
        </ul>

        <p className="mt-3.5 text-[11px] font-medium theme-text-muted">
          {project.tech.slice(0, 4).join(" · ")}
        </p>

        {/* Interactive Like & Love Reaction Bar */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-1.5">
          <div className="flex flex-1 items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => triggerReaction(e, "like")}
              aria-pressed={liked}
              aria-label={`Like ${project.title}`}
              className={cn(
                "tap-fast relative flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-all duration-150",
                liked
                  ? "border-[#F2CA46] bg-[#F2CA46]/15 text-[#8F6800] dark:text-[#F2CA46] shadow-sm"
                  : "border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-default)] hover:text-[var(--text-primary)]"
              )}
            >
              <ThumbsUp
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-150",
                  liked && "scale-110 fill-[#F2CA46]/30 text-[#8F6800] dark:text-[#F2CA46]"
                )}
              />
              <span>Like</span>
              <span className="font-mono text-[11px] tabular-nums opacity-85">
                {counts.like}
              </span>
              {burst?.type === "like" && (
                <span key={burst.key} className="hero-love-plus" aria-hidden>
                  +1
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => triggerReaction(e, "love")}
              aria-pressed={loved}
              aria-label={`Love ${project.title}`}
              className={cn(
                "tap-fast relative flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-all duration-150",
                loved
                  ? "border-[#E11D48]/55 bg-[#E11D48]/12 text-[#BE123C] dark:text-[#FB7185] shadow-sm"
                  : "border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-default)] hover:text-[var(--text-primary)]"
              )}
            >
              <Heart
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-150",
                  loved && "scale-110 fill-[#E11D48] text-[#E11D48]"
                )}
              />
              <span>Love</span>
              <span className="font-mono text-[11px] tabular-nums opacity-85">
                {counts.love}
              </span>
              {burst?.type === "love" && (
                <span
                  key={burst.key}
                  className="hero-love-plus !text-[#E11D48]"
                  aria-hidden
                >
                  +1
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-3.5 flex gap-2 border-t border-[var(--border-default)] pt-3.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-primary !h-9 flex-1 !px-3 text-xs"
            >
              <Globe className="h-4 w-4" /> Live demo
            </a>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(project.repo);
              }}
              className="btn-primary !h-9 flex-1 !px-3 text-xs"
            >
              <Maximize2 className="h-3.5 w-3.5" /> View details
            </button>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="btn-outline !h-9 !w-9 !p-0"
            aria-label={`${project.title} on GitHub`}
            title="GitHub Repository"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [search, setSearch] = useState("");
  const [dynamicImages, setDynamicImages] = useState<Record<string, string>>({});
  const [reactions, setReactions] = useState<ReactionStoreMap>({});
  const [userReactions, setUserReactions] = useState<UserReactionState>({});
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REACTION_STORAGE_KEY);
      if (saved) {
        setUserReactions(JSON.parse(saved) as UserReactionState);
      }
    } catch {
      /* ignore storage errors */
    }

    fetch("/api/projects/images")
      .then((res) => res.json())
      .then((data: { images?: Record<string, string> }) => {
        if (data.images) setDynamicImages(data.images);
      })
      .catch(() => {});

    fetch("/api/projects/reactions", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { reactions?: ReactionStoreMap }) => {
        if (data.reactions) setReactions(data.reactions);
      })
      .catch(() => {});
  }, []);

  const handleReact = useCallback(
    (repo: string, type: ReactionType) => {
      const currentUser = userReactions[repo] ?? {};
      const wasActive = Boolean(currentUser[type]);
      const action: "add" | "remove" = wasActive ? "remove" : "add";
      const delta = wasActive ? -1 : 1;

      const nextUser: UserReactionState = {
        ...userReactions,
        [repo]: {
          ...currentUser,
          [type]: !wasActive,
        },
      };
      setUserReactions(nextUser);
      try {
        localStorage.setItem(REACTION_STORAGE_KEY, JSON.stringify(nextUser));
      } catch {
        /* ignore storage errors */
      }

      setReactions((prev) => {
        const cur = prev[repo] ?? { like: 0, love: 0 };
        return {
          ...prev,
          [repo]: {
            like: type === "like" ? Math.max(0, cur.like + delta) : cur.like,
            love: type === "love" ? Math.max(0, cur.love + delta) : cur.love,
          },
        };
      });

      fetch("/api/projects/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo, type, action }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { reactions?: ReactionStoreMap } | null) => {
          if (data?.reactions) {
            setReactions(data.reactions);
          }
        })
        .catch(() => {});
    },
    [userReactions]
  );

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<ProjectCategory, number>> = {};
    for (const p of projects) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const totalReactions = useMemo(() => {
    let total = 0;
    for (const r of Object.values(reactions)) {
      total += (r.like ?? 0) + (r.love ?? 0);
    }
    return total;
  }, [reactions]);

  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const matchCat = filter === "all" || p.category === filter;
        const q = search.trim().toLowerCase();
        const matchSearch =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.repo.toLowerCase().includes(q) ||
          p.groupLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q)) ||
          p.language.toLowerCase().includes(q);
        return matchCat && matchSearch;
      }),
    [filter, search]
  );

  const selectedIndex = useMemo(
    () => (selectedRepo ? filtered.findIndex((p) => p.repo === selectedRepo) : -1),
    [filtered, selectedRepo]
  );
  const selectedProject = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  const handlePrevModal = useCallback(() => {
    if (filtered.length === 0 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filtered.length) % filtered.length;
    setSelectedRepo(filtered[prevIdx].repo);
  }, [filtered, selectedIndex]);

  const handleNextModal = useCallback(() => {
    if (filtered.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filtered.length;
    setSelectedRepo(filtered[nextIdx].repo);
  }, [filtered, selectedIndex]);

  const featuredSet = useMemo(() => new Set(FEATURED_REPOS), []);
  const motionOff = Boolean(reduceMotion);

  return (
    <section id="projects" className="section-padding section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={motionOff ? false : { opacity: 0, y: 16 }}
          whileInView={motionOff ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          <SectionHeader
            tag="Projects"
            title="Featured Work"
            subtitle="9 flagship mobile apps, web platforms, and AI systems — click any project card to inspect full details, architecture, live demo, and GitHub."
          />
        </motion.div>

        <motion.div
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          initial={motionOff ? false : { opacity: 0, y: 14 }}
          whileInView={motionOff ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.08, ease: easeOut }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="glass-card flex items-center gap-2.5 !rounded-xl px-4 py-2.5">
              <FolderOpen className="h-4 w-4 gold-accent-text" />
              <span className="text-sm">
                <span className="font-bold tabular-nums text-[var(--text-primary)]">
                  {projects.length}
                </span>
                <span className="theme-text-muted"> featured</span>
              </span>
            </div>
            <div className="glass-card flex items-center gap-2.5 !rounded-xl px-4 py-2.5">
              <Globe className="h-4 w-4 text-[#16A34A]" />
              <span className="text-sm">
                <span className="font-bold tabular-nums text-[var(--text-primary)]">
                  {liveCount}
                </span>
                <span className="theme-text-muted"> live deploys</span>
              </span>
            </div>
            <div className="glass-card flex items-center gap-2.5 !rounded-xl px-4 py-2.5">
              <Star className="h-4 w-4 fill-[#F2CA46] text-[#F2CA46]" />
              <span className="text-sm">
                <span className="font-bold tabular-nums text-[var(--text-primary)]">658+</span>
                <span className="theme-text-muted"> GitHub stars</span>
              </span>
            </div>
            <div className="glass-card flex items-center gap-2.5 !rounded-xl px-4 py-2.5">
              <Heart className="h-4 w-4 fill-[#E11D48] text-[#E11D48]" />
              <span className="text-sm">
                <span className="font-bold tabular-nums text-[var(--text-primary)]">
                  {totalReactions}
                </span>
                <span className="theme-text-muted"> reactions</span>
              </span>
            </div>
          </div>
          <a
            href={githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !h-10 text-xs"
          >
            <Github className="h-4 w-4" /> All 43 repositories
          </a>
        </motion.div>

        {/* Category Filter Bar + Search */}
        <motion.div
          className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          initial={motionOff ? false : { opacity: 0, y: 12 }}
          whileInView={motionOff ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.12, ease: easeOut }}
        >
          <LayoutGroup id="projects-category-filter">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1.5"
            >
              {projectFilters.map((f) => {
                const FilterIcon = filterIconMap[f.id] ?? LayoutGrid;
                const active = filter === f.id;
                const count = f.id === "all" ? projects.length : categoryCounts[f.id] ?? 0;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      "filter-chip relative isolate inline-flex items-center gap-1.5 !py-1.5",
                      active
                        ? "text-black"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active && !motionOff && (
                      <motion.span
                        layoutId="pindhe-project-filter"
                        className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {active && motionOff && (
                      <span className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]" />
                    )}
                    <FilterIcon className="h-3.5 w-3.5" />
                    <span>{f.label}</span>
                    <span className="tabular-nums opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 theme-text-muted" />
            <input
              type="search"
              placeholder="Search the 9 projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="theme-input h-11 w-full pl-10 pr-4 text-sm lg:w-72"
            />
          </div>
        </motion.div>

        {/* Active filter readout */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-xs theme-text-muted">
          <span>
            Showing{" "}
            <span className="font-semibold tabular-nums text-[var(--text-primary)]">
              {filtered.length}
            </span>{" "}
            of {projects.length} projects
            {filter !== "all" && (
              <>
                {" "}
                ·{" "}
                <span className="font-semibold gold-accent-text">
                  {projectFilters.find((f) => f.id === filter)?.label}
                </span>
              </>
            )}
          </span>
          {(filter !== "all" || search.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setFilter("all");
                setSearch("");
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] transition-colors hover:text-[#F2CA46]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={motionOff ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={motionOff ? undefined : { opacity: 0, y: -8 }}
              className="py-16 text-center"
            >
              <p className="theme-text-muted">No projects match your current filter or search.</p>
              <button
                type="button"
                onClick={() => {
                  setFilter("all");
                  setSearch("");
                }}
                className="btn-outline mt-4 inline-flex !h-9 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Show all projects
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${filter}-${search.trim()}`}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              variants={motionOff ? undefined : listVariants}
              initial={motionOff ? false : "hidden"}
              animate={motionOff ? undefined : "show"}
              exit={motionOff ? undefined : { opacity: 0 }}
            >
              {filtered.map((project, idx) => {
                const counts = reactions[project.repo] ?? { like: 0, love: 0 };
                const userState = userReactions[project.repo] ?? {};
                return (
                  <ProjectCard
                    key={project.repo}
                    project={project}
                    index={idx}
                    image={project.image ?? dynamicImages[project.repo]}
                    featured={featuredSet.has(project.repo)}
                    reduceMotion={reduceMotion}
                    counts={counts}
                    liked={Boolean(userState.like)}
                    loved={Boolean(userState.love)}
                    onReact={handleReact}
                    onOpen={setSelectedRepo}
                  />
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedProject && (
            <ProjectDetailModal
              project={selectedProject}
              index={selectedIndex}
              total={filtered.length}
              image={selectedProject.image ?? dynamicImages[selectedProject.repo]}
              counts={reactions[selectedProject.repo] ?? { like: 0, love: 0 }}
              liked={Boolean(userReactions[selectedProject.repo]?.like)}
              loved={Boolean(userReactions[selectedProject.repo]?.love)}
              onReact={handleReact}
              onClose={() => setSelectedRepo(null)}
              onPrev={handlePrevModal}
              onNext={handleNextModal}
            />
          )}
        </AnimatePresence>

        <motion.div
          initial={motionOff ? false : { opacity: 0, y: 20 }}
          whileInView={motionOff ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: easeOut }}
          className="mt-14 overflow-hidden rounded-2xl border border-[#F2CA46]/30 bg-black p-8 text-center text-white shadow-xl sm:p-10"
        >
          <h3 className="font-heading text-2xl font-bold text-white">Have a product in mind?</h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-neutral-300">
            {filtered.length} flagship projects — mobile apps, AI platforms, and live web portals.
            Let&apos;s build the next one together.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="btn-primary inline-flex">
              Start a project
            </a>
            <a
              href={githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark inline-flex"
            >
              <Github className="h-4 w-4" /> See everything on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
