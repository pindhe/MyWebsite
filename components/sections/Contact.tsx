"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Send,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  MessageCircle,
  Clock,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactThanks } from "@/components/ui/ContactThanks";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const contactMethods = [
  {
    id: "email",
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    hint: "Best for detailed inquiries",
    copyable: true,
  },
  {
    id: "phone",
    icon: Phone,
    label: "Phone / WhatsApp",
    value: siteConfig.phone,
    href: siteConfig.whatsapp,
    hint: "Fastest way to reach me",
    copyable: true,
  },
  {
    id: "location",
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    hint: "Available for remote & local work",
    copyable: false,
  },
];

const socials = [
  { icon: Github, href: siteConfig.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn" },
  { icon: MessageCircle, href: siteConfig.whatsapp, label: "WhatsApp" },
  { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
];

const inquiryTopics = [
  { id: "Web Application", placeholder: "Tell me about your website or web app goals, features, and timeline..." },
  { id: "Mobile App", placeholder: "Describe your Flutter or Android app idea, target users, and key screens..." },
  { id: "AI Solution", placeholder: "Share what AI automation, chatbot, or smart workflow you want to build..." },
  { id: "UI/UX & Design", placeholder: "Tell me about the brand, product design, or redesign you need..." },
  { id: "Hire / Full-Time", placeholder: "Share details about the role, team, and how I can contribute..." },
];

type FormStatus = "idle" | "sending" | "sent" | "error";

type SentReceipt = {
  id: string;
  delivered: boolean;
  provider: string;
  needsActivation?: boolean;
  createdAt: string;
  whatsappHref: string;
  mailtoHref: string;
};

const inputClass = "theme-input h-12 w-full px-4 text-sm";

function useHargeisaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Mogadishu",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTime(formatted);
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

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SentReceipt | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const hargeisaTime = useHargeisaTime();

  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: inquiryTopics[0].id,
    message: "",
    company: "",
  });

  useEffect(() => {
    const onSelectTopic = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const nextTopic = custom.detail;
      if (nextTopic && inquiryTopics.some((t) => t.id === nextTopic)) {
        setForm((prev) => ({ ...prev, topic: nextTopic }));
      }
    };
    window.addEventListener("pindhe:select-topic", onSelectTopic);
    return () => window.removeEventListener("pindhe:select-topic", onSelectTopic);
  }, []);

  const activePlaceholder = useMemo(
    () =>
      inquiryTopics.find((t) => t.id === form.topic)?.placeholder ??
      "Tell me about your project, timeline, and goals...",
    [form.topic]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  const closeThanks = useCallback(() => setModalOpen(false), []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const snapshot = { ...form };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        id?: string;
        delivered?: boolean;
        provider?: string;
        needsActivation?: boolean;
        createdAt?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not send your message. Please try again.");
      }

      const summaryText = [
        `Assalamu Alaikum Eng Nour,`,
        `Name: ${snapshot.name.trim()}`,
        `Email: ${snapshot.email.trim()}`,
        `Topic: ${snapshot.topic}`,
        ``,
        snapshot.message.trim(),
      ].join("\n");

      const whatsappHref = `${siteConfig.whatsapp}?text=${encodeURIComponent(summaryText)}`;
      const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `[${snapshot.topic}] Message from ${snapshot.name.trim()}`
      )}&body=${encodeURIComponent(summaryText)}`;

      setReceipt({
        id: data.id ?? "MSG-SENT",
        delivered: Boolean(data.delivered),
        provider: data.provider ?? "server",
        needsActivation: Boolean(data.needsActivation),
        createdAt: data.createdAt ?? new Date().toISOString(),
        whatsappHref,
        mailtoHref,
      });

      setStatus("sent");
      setModalOpen(true);
      setForm({
        name: "",
        email: "",
        topic: inquiryTopics[0].id,
        message: "",
        company: "",
      });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not send the message.");
    }
  };

  return (
    <section id="contact" className="section-padding section-alt relative overflow-hidden">
      <ContactThanks
        open={modalOpen}
        onClose={closeThanks}
        referenceId={receipt?.id}
        delivered={receipt?.delivered ?? true}
        whatsappUrl={receipt?.whatsappHref}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Contact"
          title="Get In Touch"
          subtitle="Send a real message straight to my inbox or connect directly on WhatsApp — let's build something exceptional."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left — Contact info */}
          <div className="space-y-5 lg:col-span-5">
            <GlassCard className="!p-6">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2CA46] text-black">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                      Let&apos;s talk
                    </h3>
                    <p className="text-sm theme-text-muted">Open to projects &amp; collaborations</p>
                  </div>
                </div>
                {hargeisaTime && (
                  <div className="text-right">
                    <p className="text-[10px] font-semibold uppercase tracking-wider theme-text-muted">
                      Hargeisa
                    </p>
                    <p className="font-mono text-xs font-bold tabular-nums gold-accent-text">
                      {hargeisaTime}
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {contactMethods.map(({ id, icon: Icon, label, value, href, hint, copyable }) => (
                  <div
                    key={id}
                    className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-colors hover:border-[var(--border-default)] hover:bg-[var(--bg-base)]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider theme-text-muted">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="mt-0.5 flex items-center gap-1 truncate text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[#F2CA46]"
                        >
                          <span className="truncate">{value}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">{value}</p>
                      )}
                      {hint && <p className="mt-0.5 text-xs theme-text-muted">{hint}</p>}
                    </div>
                    {copyable && (
                      <button
                        type="button"
                        onClick={() => void handleCopy(id, value)}
                        aria-label={`Copy ${label}`}
                        title={`Copy ${label}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-muted)] transition-colors hover:border-[#F2CA46] hover:text-[#F2CA46]"
                      >
                        {copiedId === id ? (
                          <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#16A34A]/30 bg-[#16A34A]/10 px-4 py-3">
                <Clock className="h-4 w-4 shrink-0 text-[#16A34A]" />
                <p className="text-xs theme-text-secondary">
                  <span className="font-semibold text-[#16A34A]">24h response</span> — usually replies the same day
                </p>
              </div>
            </GlassCard>

            {/* Social links */}
            <GlassCard className="!p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider theme-text-muted">
                Connect with me
              </p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link-card"
                  >
                    <Icon className="h-4 w-4 gold-accent-text" />
                    {label}
                  </a>
                ))}
              </div>
            </GlassCard>

            {/* Quick WhatsApp CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark w-full !h-12 justify-center"
            >
              <MessageCircle className="h-4 w-4 text-[#16A34A]" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Right — Dynamic Form */}
          <GlassCard className="lg:col-span-7 !p-6 sm:!p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm theme-text-muted">
                  Choose a topic, describe your goal, and submit directly.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold gold-accent-text">
                <Sparkles className="h-3.5 w-3.5" />
                Direct delivery
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Honeypot */}
              <div className="hidden" aria-hidden>
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Topic Selector */}
              <div>
                <p className="mb-2 text-xs font-semibold text-[var(--text-secondary)]">
                  What are we building?
                </p>
                <div className="flex flex-wrap gap-2">
                  {inquiryTopics.map((item) => {
                    const active = form.topic === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, topic: item.id }))}
                        className={cn(
                          "tap-fast rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap",
                          active
                            ? "border-[#F2CA46] bg-[#F2CA46] text-black shadow-sm"
                            : "border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:border-[#F2CA46] hover:text-[var(--text-primary)]"
                        )}
                      >
                        {item.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                    Full Name <span className="gold-accent-text">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={80}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                    Email Address <span className="gold-accent-text">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="youremail@gmail.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="message" className="text-xs font-semibold text-[var(--text-secondary)]">
                    Message <span className="gold-accent-text">*</span>
                  </label>
                  <span className="font-mono text-[11px] tabular-nums theme-text-muted">
                    {form.message.length} / 4000
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={8}
                  maxLength={4000}
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder={activePlaceholder}
                  className={cn(inputClass, "h-auto resize-none py-3")}
                />
              </div>

              {/* Delivery confirmation banner */}
              {status === "sent" && receipt && (
                <div className="rounded-xl border border-[#16A34A]/35 bg-[#16A34A]/10 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#16A34A]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span>
                        {receipt.delivered
                          ? "Sent & delivered! Thank you for reaching out."
                          : "Message saved! Send a quick copy via WhatsApp or Email below."}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                      {receipt.id}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={receipt.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !h-9 !px-3.5 text-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Also send via WhatsApp
                    </a>
                    <a
                      href={receipt.mailtoHref}
                      className="btn-outline !h-9 !px-3.5 text-xs"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email App
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {status === "error" ? (
                  <p className="text-sm font-medium text-[#DC2626]">{error}</p>
                ) : (
                  <p className="text-xs theme-text-muted">
                    Direct inbox: <span className="font-medium text-[var(--text-primary)]">{siteConfig.email}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : status === "sent" ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Send Another
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
