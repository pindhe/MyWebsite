"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Handshake,
  Home,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  UserRound,
  CodeXml,
  FolderKanban,
  Sparkles,
  Briefcase,
  Images,
  Send,
  X,
  type LucideIcon,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { CVLink } from "@/components/ui/CVLink";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { navLinks, siteConfig } from "@/lib/config";
import { getActiveSectionHash } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Home,
  UserRound,
  CodeXml,
  FolderKanban,
  Sparkles,
  Briefcase,
  Images,
  Send,
};

const highlightSpring = { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.7 };
const hashes = navLinks.map((link) => link.href);

export function Navbar() {
  const reduceMotion = Boolean(useReducedMotion());
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lockUntil = useRef(0);
  const showBottomNav = scrolled && !mobileOpen;

  useEffect(() => {
    setMounted(true);
  }, []);

  const syncFromScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);
    if (performance.now() < lockUntil.current) return;
    const next = getActiveSectionHash(hashes);
    setActive((current) => (current === next ? current : next));
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        syncFromScroll();
        ticking = false;
      });
    };
    syncFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("scrollend", onScroll);
    const main = document.querySelector("main");
    const observer = main ? new MutationObserver(() => syncFromScroll()) : null;
    observer?.observe(main as Element, { childList: true, subtree: true });
    const late = [400, 1200, 2500].map((ms) => window.setTimeout(syncFromScroll, ms));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("scrollend", onScroll);
      observer?.disconnect();
      late.forEach((id) => window.clearTimeout(id));
    };
  }, [syncFromScroll]);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hashes.includes(hash)) {
      lockUntil.current = performance.now() + 900;
      setActive(hash);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.bottomNav = showBottomNav ? "1" : "0";
    return () => {
      delete document.documentElement.dataset.bottomNav;
    };
  }, [showBottomNav]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const onNavClick = (href: string) => {
    setActive(href);
    setHovered(null);
    setMobileOpen(false);
    lockUntil.current = performance.now() + 2000;

    const started = performance.now();
    const release = () => {
      const el = document.getElementById(href.slice(1));
      if (!el || performance.now() - started > 2000) {
        lockUntil.current = 0;
        syncFromScroll();
        return;
      }
      const header = document.querySelector("header");
      const probe = (header?.getBoundingClientRect().bottom ?? 80) + 20;
      const rect = el.getBoundingClientRect();
      if (rect.top <= probe + 8 && rect.bottom > probe) {
        lockUntil.current = 0;
        return;
      }
      requestAnimationFrame(release);
    };
    requestAnimationFrame(release);
  };

  return (
    <>
      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 overflow-visible transition-[padding,background,border,box-shadow] duration-200",
          scrolled || mobileOpen ? "theme-nav-scrolled py-3 backdrop-blur-xl" : "py-4 sm:py-5"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
        >
          {/* Brand Identity */}
          <a
            href="#home"
            className="nav-brand relative z-10 flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CA46]"
            aria-label={siteConfig.shortName}
            onClick={() => onNavClick("#home")}
          >
            <BrandLogo size={38} priority />
            <span className="nav-brand-name font-heading text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
              Eng <span className="gold-accent-text">Pindhe</span>
            </span>
          </a>

          {/* Desktop Center Navigation Rail (icon-compact on lg, labeled on xl) */}
          <LayoutGroup id="nav-rail">
            <div className="nav-rail" onMouseLeave={() => setHovered(null)}>
              {navLinks.map((link) => {
                const Icon = iconMap[link.icon];
                const isActive = active === link.href;
                const isHovered = hovered === link.href;
                const showTooltip = isHovered || (isActive && !hovered);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-label={link.label}
                    aria-current={isActive ? "page" : undefined}
                    title={link.label}
                    className={cn(
                      "nav-icon-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CA46]",
                      isActive && "nav-icon-btn-active",
                      isHovered && !isActive && "nav-icon-btn-hover"
                    )}
                    onMouseEnter={() => setHovered(link.href)}
                    onFocus={() => setHovered(link.href)}
                    onBlur={() => setHovered(null)}
                    onClick={() => onNavClick(link.href)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-highlight"
                        className="nav-icon-highlight"
                        transition={reduceMotion ? { duration: 0 } : highlightSpring}
                      />
                    )}
                    {Icon && (
                      <Icon className="h-[16px] w-[16px] shrink-0" strokeWidth={isActive ? 2.35 : 1.85} />
                    )}
                    <span className="nav-icon-label hidden xl:inline">{link.label}</span>
                    {showTooltip && (
                      <motion.span
                        initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.14 }}
                        className="nav-icon-name xl:hidden"
                      >
                        {link.label}
                      </motion.span>
                    )}
                  </a>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right Controls: Theme, CV, Hire & Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <CVLink
              className="nav-action-btn btn-outline hidden sm:inline-flex"
              aria-label="Download CV"
              title="View or Download CV (PDF)"
            >
              <Download className="h-4 w-4" />
              <span>CV</span>
            </CVLink>
            <a
              href="#contact"
              aria-label="Hire me"
              title="Hire me"
              className="nav-action-btn btn-primary"
              data-hire-flight
              onClick={() => onNavClick("#contact")}
            >
              <Handshake className="h-4 w-4" />
              <span className="hidden sm:inline">Hire</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="tap-fast flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[#F2CA46] hover:text-[#F2CA46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CA46] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile & Tablet Full Drawer Menu (accessible at scrollY === 0 too) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation menu"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 z-[110] bg-black/70 pt-20 backdrop-blur-md lg:hidden"
              >
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="mx-4 overflow-hidden rounded-2xl border border-[#F2CA46]/30 bg-[var(--bg-elevated)] p-4 shadow-2xl sm:mx-6"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[var(--border-default)] pb-3">
                    <div>
                      <p className="font-heading text-sm font-bold text-[var(--text-primary)]">
                        {siteConfig.name}
                      </p>
                      <p className="text-xs theme-text-muted">
                        Software Engineer · Full Stack · AI
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-primary)] transition-colors hover:border-[#F2CA46] hover:bg-[#F2CA46] hover:text-black"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {navLinks.map((link) => {
                      const Icon = iconMap[link.icon];
                      const isActive = active === link.href;
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          onClick={() => onNavClick(link.href)}
                          className={cn(
                            "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors",
                            isActive
                              ? "border-[#F2CA46] bg-[#F2CA46] text-black"
                              : "border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] hover:border-[#F2CA46]"
                          )}
                        >
                          {Icon && (
                            <Icon
                              className={cn(
                                "h-4 w-4 shrink-0",
                                isActive ? "text-black" : "gold-accent-text"
                              )}
                            />
                          )}
                          <span className="truncate">{link.label}</span>
                        </a>
                      );
                    })}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-default)] pt-4">
                    <CVLink
                      onClick={() => setMobileOpen(false)}
                      className="btn-outline !h-10 text-xs"
                    >
                      <Download className="h-4 w-4" />
                      View CV
                    </CVLink>
                    <a
                      href="#contact"
                      data-hire-flight
                      onClick={() => onNavClick("#contact")}
                      className="btn-primary !h-10 text-xs"
                    >
                      <Handshake className="h-4 w-4" />
                      Hire Me
                    </a>
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-1 text-xs theme-text-muted">
                    <a
                      href={siteConfig.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#16A34A] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <div className="flex items-center gap-3">
                      <a
                        href={siteConfig.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="hover:text-[#F2CA46]"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      <a
                        href={siteConfig.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="hover:text-[#F2CA46]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        aria-label="Email"
                        className="hover:text-[#F2CA46]"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Mobile Scroll-Activated Bottom Dock */}
      <nav
        className={cn("nav-bottom", showBottomNav && "nav-bottom-show")}
        aria-label="Page sections"
      >
        <LayoutGroup id="nav-bottom">
          {navLinks.map((link) => {
            const Icon = iconMap[link.icon];
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-label={link.label}
                aria-current={isActive ? "page" : undefined}
                className={cn("nav-bottom-btn", isActive && "nav-bottom-btn-active")}
                onClick={() => onNavClick(link.href)}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-bottom-highlight"
                    className="nav-bottom-highlight"
                    transition={reduceMotion ? { duration: 0 } : highlightSpring}
                  />
                )}
                {Icon && <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.4 : 1.85} />}
                <span>{link.label}</span>
              </a>
            );
          })}
        </LayoutGroup>
      </nav>
    </>
  );
}
