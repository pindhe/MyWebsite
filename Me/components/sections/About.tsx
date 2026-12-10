"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CVLink } from "@/components/ui/CVLink";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/config";
import {
  Target,
  Eye,
  Rocket,
  MapPin,
  Palette,
  Brain,
  Cloud,
  HeartPulse,
  Smartphone,
  Layers,
  Download,
  Handshake,
  ArrowRight,
} from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Mission",
    text: siteConfig.about.mission,
  },
  {
    icon: Eye,
    title: "Vision",
    text: siteConfig.about.vision,
  },
  {
    icon: Rocket,
    title: "Languages",
    text: `${siteConfig.about.languages.join(" and ")} — professional communication across clients, teams, and documentation.`,
  },
];

const highlights = [
  { icon: Layers, label: "Full Stack Development" },
  { icon: Smartphone, label: "Mobile App Development" },
  { icon: Palette, label: "UI/UX & Graphic Design" },
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Cloud, label: "IT Support & Networks" },
  { icon: HeartPulse, label: "Video Editing & Media" },
];

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="section-padding section-alt relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="About Me"
          title={siteConfig.about.headline}
          subtitle={siteConfig.about.subtitle}
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <GlassCard className="overflow-hidden !p-0" animate={false}>
              <div className="relative aspect-[4/5] w-full bg-black sm:aspect-[3/4] lg:h-80 lg:aspect-auto">
                <Image
                  src={siteConfig.profileImage}
                  alt={siteConfig.name}
                  fill
                  quality={90}
                  sizes="(min-width:1024px) 360px, 90vw"
                  className="object-cover object-[center_20%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[var(--bg-elevated)] via-[var(--bg-elevated)]/70 to-transparent" />
              </div>

              <div className="relative -mt-10 px-5 pb-6 pt-0 text-center sm:px-6">
                <div className="mb-3 flex justify-center">
                  <BrandLogo size={56} />
                </div>
                <h3 className="font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {siteConfig.hero.displayName}
                </h3>
                <p className="mt-1 text-sm font-medium gold-accent-text">{siteConfig.roles[0]}</p>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs theme-text-muted">
                  <MapPin className="h-3.5 w-3.5 gold-accent-text" />
                  <span>{siteConfig.location}</span>
                </div>

                <p className="mt-4 text-xs font-medium leading-relaxed theme-text-secondary">
                  {siteConfig.about.domains.join(" · ")}
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <CVLink className="btn-primary !h-10 !px-4 text-xs">
                    <Download className="h-4 w-4" />
                    Download CV
                  </CVLink>
                  <a href="#contact" data-hire-flight className="btn-outline !h-10 !px-4 text-xs">
                    <Handshake className="h-4 w-4" />
                    Hire me
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.aside>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <GlassCard>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] gold-accent-text">
                My story
              </p>
              {siteConfig.about.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 text-[15px] leading-relaxed theme-text-secondary">
                  {paragraph}
                </p>
              ))}

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] px-3.5 py-3 text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2CA46] text-black">
                      <item.icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((item, i) => (
            <GlassCard key={item.title} delay={i * 0.08} className="group">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed theme-text-muted">{item.text}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] gold-accent-text">
                Path
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)]">
                The journey so far
              </h3>
            </div>
            <a
              href="#education"
              className="inline-flex items-center gap-1.5 text-sm font-semibold gold-accent-text transition-opacity hover:opacity-80"
            >
              Academic background
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.about.journey.map((step, i) => (
              <GlassCard key={step.year} delay={i * 0.05} className="!p-5">
                <span className="font-mono text-sm font-bold tabular-nums gold-accent-text">
                  {step.year}
                </span>
                <h4 className="mt-2 font-heading text-sm font-semibold leading-snug text-[var(--text-primary)]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed theme-text-muted">{step.place}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
