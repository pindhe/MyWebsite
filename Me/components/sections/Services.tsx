"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  Palette,
  Globe,
  Smartphone,
  Server,
  Brain,
  Cloud,
  Plug,
  Database,
  ShieldCheck,
  MessageSquare,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Check,
  Layers,
  Users,
  Sparkles,
  X,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  services,
  siteConfig,
  type ServiceCategory,
  type ServiceEntry,
} from "@/lib/config";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Palette,
  Globe,
  Smartphone,
  Server,
  Brain,
  Cloud,
  Plug,
  Database,
  ShieldCheck,
  MessageSquare,
};

const serviceCategories: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "engineering", label: "Engineering" },
  { id: "ai-design", label: "AI & Design" },
  { id: "infrastructure", label: "Cloud & IT" },
];

function navigateToContactTopic(topic: string) {
  window.dispatchEvent(new CustomEvent("pindhe:select-topic", { detail: topic }));
  const target = document.getElementById("contact");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.hash = "#contact";
  }
}

function ServiceDetailModal({
  service,
  orderNumber,
  onClose,
}: {
  service: ServiceEntry;
  orderNumber: string;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!mounted) return null;

  const Icon = iconMap[service.icon] || Globe;
  const whatsappHref = `${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Assalamu Alaikum Eng Nour, I'd like to discuss "${service.title}" for my project.`
  )}`;

  const handleRequest = () => {
    onClose();
    window.setTimeout(() => {
      navigateToContactTopic(service.contactTopic);
    }, 120);
  };

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#F2CA46]/35 bg-[var(--bg-elevated)] shadow-2xl"
      >
        {/* Top Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors hover:border-[#F2CA46] hover:bg-[#F2CA46] hover:text-black"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 pr-10">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2CA46] text-black shadow-sm">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="font-mono tabular-nums gold-accent-text">{orderNumber}</span>
                <span className="theme-text-muted">·</span>
                <span className="uppercase tracking-wider theme-text-muted">
                  {service.categoryLabel}
                </span>
                <span className="theme-text-muted">·</span>
                <span className="inline-flex items-center gap-1 theme-text-secondary">
                  <Clock className="h-3.5 w-3.5 gold-accent-text" />
                  {service.timeline}
                </span>
              </div>
              <h3
                id="service-modal-title"
                className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
              >
                {service.title}
              </h3>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed theme-text-secondary">
            {service.description}
          </p>

          {/* Ideal For & Example Work */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-4">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider gold-accent-text">
                <Users className="h-3.5 w-3.5" />
                Ideal For
              </p>
              <p className="mt-1.5 text-xs leading-relaxed theme-text-secondary">
                {service.idealFor}
              </p>
            </div>

            {service.exampleWork ? (
              <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider gold-accent-text">
                  <Briefcase className="h-3.5 w-3.5" />
                  Portfolio Proof
                </p>
                <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[var(--text-primary)]">
                  {service.exampleWork}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider gold-accent-text">
                  <Sparkles className="h-3.5 w-3.5" />
                  Delivery Standard
                </p>
                <p className="mt-1.5 text-xs leading-relaxed theme-text-secondary">
                  Clean code, documentation, responsive testing &amp; post-launch support.
                </p>
              </div>
            )}
          </div>

          {/* Complete Deliverables */}
          <div className="mt-6">
            <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              <Layers className="h-3.5 w-3.5 gold-accent-text" />
              What&apos;s Included
            </p>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 gold-accent-text" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="mt-6 border-t border-[var(--border-default)] pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider theme-text-muted">
              Core Tools &amp; Stack
            </p>
            <p className="mt-1.5 text-xs font-semibold gold-accent-text">
              {service.stack.join(" · ")}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-default)] bg-[var(--bg-base)] px-6 py-4">
          <button
            type="button"
            onClick={handleRequest}
            className="btn-primary flex-1 sm:flex-initial"
          >
            <MessageSquare className="h-4 w-4" />
            Request This Service
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 sm:flex-initial"
          >
            <MessageCircle className="h-4 w-4 text-[#16A34A]" />
            Ask on WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export function Services() {
  const [filter, setFilter] = useState<ServiceCategory>("all");
  const [selected, setSelected] = useState<{ service: ServiceEntry; order: string } | null>(null);

  const counts = useMemo(
    () => ({
      all: services.length,
      engineering: services.filter((s) => s.category === "engineering").length,
      "ai-design": services.filter((s) => s.category === "ai-design").length,
      infrastructure: services.filter((s) => s.category === "infrastructure").length,
    }),
    []
  );

  const visibleServices = useMemo(() => {
    const mapped = services.map((service, idx) => ({
      service,
      order: String(idx + 1).padStart(2, "0"),
    }));
    if (filter === "all") return mapped;
    return mapped.filter((entry) => entry.service.category === filter);
  }, [filter]);

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Services"
          title="What I Offer"
          subtitle="End-to-end engineering, mobile apps, AI solutions, multimedia design, cloud deployment, and IT & security systems."
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <LayoutGroup id="services-filter">
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1.5">
              {serviceCategories.map((cat) => {
                const active = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFilter(cat.id)}
                    className={cn(
                      "filter-chip relative isolate inline-flex items-center gap-1.5 !py-1.5",
                      active
                        ? "text-black"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="pindhe-service-filter"
                        className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span>{cat.label}</span>
                    <span className="tabular-nums opacity-70">({counts[cat.id]})</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <p className="text-xs font-medium theme-text-muted">
            Click any service for deliverables &amp; stack details
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map(({ service, order }, i) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <GlassCard
                key={service.id}
                delay={i * 0.04}
                className="group relative flex flex-col !p-0 overflow-hidden"
              >
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs font-bold tabular-nums gold-accent-text">
                        {order}
                      </span>
                      <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] font-medium theme-text-muted">
                        <Clock className="h-3 w-3" />
                        {service.timeline}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-wider theme-text-muted">
                    {service.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed theme-text-muted">
                    {service.description}
                  </p>

                  {/* Key Deliverables */}
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-default)] pt-4">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 gold-accent-text" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack strip */}
                  <p className="mt-auto pt-4 text-xs font-semibold gold-accent-text">
                    {service.stack.slice(0, 4).join(" · ")}
                  </p>
                </div>

                {/* Card Footer Actions */}
                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-default)] bg-[var(--bg-base)]/60 px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => setSelected({ service, order })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[#F2CA46]"
                  >
                    <Layers className="h-3.5 w-3.5 gold-accent-text" />
                    Explore details
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToContactTopic(service.contactTopic)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    Request
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 overflow-hidden rounded-2xl border border-[#F2CA46]/30 bg-black p-8 text-center text-white shadow-xl sm:p-10"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2CA46]">
            Web · Mobile · AI · IT Systems
          </p>
          <h3 className="mt-2 font-heading text-2xl font-bold text-white">
            Ready to start your project?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-neutral-300">
            Let&apos;s discuss your goals and turn them into a fast, reliable, and impactful digital product.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="btn-primary inline-flex">
              <MessageSquare className="h-4 w-4" /> Contact Me
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex !border-white/25 !bg-white/5 !text-white hover:!border-[#F2CA46] hover:!text-[#F2CA46]"
            >
              <MessageCircle className="h-4 w-4 text-[#16A34A]" /> WhatsApp Direct
            </a>
          </div>
        </motion.div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selected && (
          <ServiceDetailModal
            service={selected.service}
            orderNumber={selected.order}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
