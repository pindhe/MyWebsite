"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CVLink } from "@/components/ui/CVLink";
import { navLinks, projects, siteConfig } from "@/lib/config";

const socials = [
  { icon: Github, href: siteConfig.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn" },
  { icon: MessageCircle, href: siteConfig.whatsapp, label: "WhatsApp" },
  { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
];

const showcaseWork = projects.slice(0, 6);

function useHargeisaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Africa/Mogadishu",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTime("");
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export function Footer() {
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const hargeisaTime = useHargeisaClock();

  const handleCopy = async (key: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="theme-footer relative overflow-hidden pb-24 pt-14 lg:pb-12">
      {/* Subtle gold top hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2CA46]/60 to-transparent"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Collaboration Strip */}
        <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-[#F2CA46]/25 bg-[#111111] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CA46]">
              Open for Collaborations &amp; Engineering Roles
            </p>
            <h2 className="mt-2 font-heading text-xl font-bold text-white sm:text-2xl">
              Let&apos;s build something fast, reliable, and impactful.
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
              Full-stack web applications, websites, Flutter &amp; Kotlin mobile apps, AI solutions,
              and IT systems tailored to your goals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary !h-11 text-xs sm:text-sm">
              <Send className="h-4 w-4" />
              Start a Project
            </a>
            <CVLink className="btn-outline !h-11 !border-white/20 !bg-white/5 text-xs !text-white hover:!border-[#F2CA46] hover:!text-[#F2CA46] sm:text-sm">
              <FileText className="h-4 w-4" />
              View CV
            </CVLink>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !h-11 !border-white/20 !bg-white/5 text-xs !text-white hover:!border-[#F2CA46] hover:!text-[#F2CA46] sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 text-[#16A34A]" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Main 12-Column Footer Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label={siteConfig.shortName}
            >
              <BrandLogo size={48} />
              <div>
                <span className="block font-heading text-base font-bold tracking-tight text-white">
                  Eng <span className="text-[#F2CA46]">Nour H. Pindhe</span>
                </span>
                <span className="block text-xs text-neutral-400">
                  Software Engineer · Full Stack · Mobile · AI
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              {siteConfig.bio}
            </p>
            <p className="mt-4 text-xs font-medium text-neutral-500">
              English · Somali &nbsp;·&nbsp; Hargeisa, Somaliland
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F2CA46]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Work Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Selected Work
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              {showcaseWork.map((project) => {
                const href = project.liveUrl ?? project.github;
                return (
                  <li key={project.repo}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#F2CA46]"
                    >
                      <span className="truncate">{project.title}</span>
                      <span className="text-[11px] text-neutral-500">
                        · {project.groupLabel}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Contact & Social Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Direct Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              {/* Email row with Copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#111111] px-3.5 py-2.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-neutral-300 transition-colors hover:text-[#F2CA46]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F2CA46]" />
                  <span className="truncate text-xs font-medium sm:text-sm">
                    {siteConfig.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy("email", siteConfig.email)}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black text-neutral-400 transition-colors hover:border-[#F2CA46] hover:text-[#F2CA46]"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp row with Copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#111111] px-3.5 py-2.5">
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-2.5 text-neutral-300 transition-colors hover:text-[#F2CA46]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F2CA46]" />
                  <span className="truncate font-mono text-xs font-medium tabular-nums sm:text-sm">
                    {siteConfig.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy("phone", siteConfig.phone)}
                  aria-label="Copy phone number"
                  title="Copy phone"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black text-neutral-400 transition-colors hover:border-[#F2CA46] hover:text-[#F2CA46]"
                >
                  {copiedKey === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location & Hargeisa local clock */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#F2CA46]" />
                  {siteConfig.location}
                </span>
                {hargeisaTime && (
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-neutral-300">
                    <Clock className="h-3.5 w-3.5 text-[#F2CA46]" />
                    {hargeisaTime}
                  </span>
                )}
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#1A1A1A] text-neutral-300 transition-colors hover:border-[#F2CA46] hover:bg-[#F2CA46] hover:text-black"
                  aria-label={label}
                  title={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-neutral-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-neutral-400">
            Web Applications · Websites · Mobile Apps · AI Solutions
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="tap-fast inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111111] px-3 py-1.5 font-semibold text-neutral-300 transition-colors hover:border-[#F2CA46] hover:bg-[#F2CA46] hover:text-black"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
