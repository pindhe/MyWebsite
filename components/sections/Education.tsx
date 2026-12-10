"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Award,
  ScrollText,
  Calendar,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education, type EducationKind } from "@/lib/config";
import { cn } from "@/lib/utils";

type EduFilter = "all" | "formal" | "certificate";

const kindLabels: Record<EducationKind, string> = {
  degree: "Degree & School",
  diploma: "Diploma",
  certificate: "Certificate",
};

export function Education() {
  const [filter, setFilter] = useState<EduFilter>("all");

  const completed = education.filter((e) => e.status === "Completed").length;
  const inProgress = education.filter((e) => e.status === "In Progress").length;
  const institutions = new Set(education.map((e) => e.school)).size;

  const formalPrograms = useMemo(
    () => education.filter((e) => e.kind === "degree" || e.kind === "diploma"),
    []
  );
  const certificates = useMemo(
    () => education.filter((e) => e.kind === "certificate"),
    []
  );

  const showFormal = filter === "all" || filter === "formal";
  const showCertificates = filter === "all" || filter === "certificate";

  const tabs: { id: EduFilter; label: string; count: number }[] = [
    { id: "all", label: "All Credentials", count: education.length },
    { id: "formal", label: "Degrees & Diplomas", count: formalPrograms.length },
    { id: "certificate", label: "Certificates", count: certificates.length },
  ];

  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Education"
          title="Academic Background"
          subtitle="Degrees, diplomas, and professional certificates from Abaarso Tech University, Telesom Academy, Somaliland Innovation Zone, Tanaad College, Iqra College, Google, Meta & Coursera, and Alison."
        />

        {/* Summary */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Credentials", value: education.length },
            { label: "Completed", value: completed },
            { label: "In Progress", value: inProgress },
            { label: "Institutions", value: institutions },
          ].map((s) => (
            <div key={s.label} className="glass-card p-5 text-center">
              <p className="font-heading text-xl font-bold tabular-nums text-[var(--text-primary)]">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-medium theme-text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="mx-auto mb-10 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          <div className="flex flex-wrap justify-center gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "filter-chip !py-1.5",
                  filter === tab.id
                    ? "bg-[#F2CA46] text-black shadow-sm"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {tab.label}
                <span className="ml-1.5 tabular-nums opacity-75">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Degrees & Diplomas Timeline */}
        {showFormal && (
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 gold-accent-text" />
                <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  Degrees &amp; Technical Diplomas
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums theme-text-muted">
                {formalPrograms.length} programs
              </span>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 hidden h-full w-px bg-[var(--border-default)] md:block" />

              <div className="space-y-5">
                {formalPrograms.map((edu, i) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className="relative md:pl-16"
                  >
                    <div
                      className={cn(
                        "absolute left-[18px] top-8 hidden h-3.5 w-3.5 rounded-full border-2 bg-[var(--bg-base)] md:block",
                        edu.status === "Completed" ? "border-[#16A34A]" : "border-[#F2CA46]"
                      )}
                    />

                    <GlassCard className="group">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                            {edu.kind === "degree" ? (
                              <GraduationCap className="h-5 w-5" />
                            ) : (
                              <ScrollText className="h-5 w-5" />
                            )}
                          </div>
                          <div>
                            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs">
                              <span
                                className={cn(
                                  "font-semibold uppercase tracking-wider",
                                  edu.status === "Completed"
                                    ? "text-[#16A34A]"
                                    : "gold-accent-text"
                                )}
                              >
                                {edu.status}
                              </span>
                              <span className="theme-text-muted" aria-hidden>·</span>
                              <span className="font-medium theme-text-muted">
                                {kindLabels[edu.kind]}
                              </span>
                              <span className="theme-text-muted" aria-hidden>·</span>
                              <span className="font-medium theme-text-muted">{edu.field}</span>
                            </div>
                            <h4 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                              {edu.degree}
                            </h4>
                            <p className="text-sm font-semibold theme-text-secondary">{edu.school}</p>
                            <p className="mt-1 flex items-center gap-1 text-xs theme-text-muted">
                              <MapPin className="h-3 w-3" /> {edu.location}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium tabular-nums theme-text-muted">
                          <Calendar className="h-3.5 w-3.5 gold-accent-text" />
                          {edu.period}
                        </span>
                      </div>

                      {edu.description && (
                        <p className="mt-4 text-sm leading-relaxed theme-text-secondary">
                          {edu.description}
                        </p>
                      )}

                      {edu.highlights.length > 0 && (
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                          {edu.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                              <CheckCircle2 className="h-4 w-4 shrink-0 gold-accent-text" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}

                      {edu.projectLink && (
                        <a
                          href={edu.projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold gold-accent-text hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View related work
                        </a>
                      )}
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Professional Certificates Grid */}
        {showCertificates && (
          <div className={cn("mx-auto max-w-4xl", showFormal && "mt-14")}>
            <div className="mb-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 gold-accent-text" />
                <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  Certifications &amp; Specializations
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums theme-text-muted">
                {certificates.length} certificates
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {certificates.map((cert, i) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <GlassCard className="group flex h-full flex-col !p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                          <Award className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider gold-accent-text">
                            {cert.field}
                          </p>
                          <h4 className="mt-0.5 font-heading text-base font-bold leading-snug text-[var(--text-primary)]">
                            {cert.degree}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed theme-text-secondary">
                      {cert.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-default)] pt-3.5 text-xs theme-text-muted mt-4">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {cert.school}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums">
                        {cert.period}
                      </span>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Institutions note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-2 text-xs font-medium theme-text-muted">
            <BookOpen className="h-4 w-4 gold-accent-text" />
            All {education.length} credentials match the CV — download the resume or inspect linked repositories
          </p>
        </motion.div>
      </div>
    </section>
  );
}
