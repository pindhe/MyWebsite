"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  Github,
  Star,
  GitBranch,
  Users,
  MapPin,
  ExternalLink,
  Loader2,
  Calendar,
  Award,
  Phone,
  UserCheck,
  Building2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Education } from "@/components/sections/Education";
import { experience, references, githubProfile, type ExperienceEntry } from "@/lib/config";
import type { GitHubProfileData } from "@/lib/github";
import { cn } from "@/lib/utils";

type ExperienceFilter = "all" | ExperienceEntry["type"];

const typeLabels: Record<ExperienceEntry["type"], string> = {
  work: "Work",
  internship: "Internship",
  training: "Competition",
};

const filterTabs: { id: ExperienceFilter; label: string }[] = [
  { id: "all", label: "All Roles" },
  { id: "work", label: "Work" },
  { id: "internship", label: "Internship" },
  { id: "training", label: "Competitions" },
];

export function Experience() {
  const [github, setGithub] = useState<GitHubProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<ExperienceFilter>("all");

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((data: GitHubProfileData) => setGithub(data))
      .catch(() => null)
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    return {
      all: experience.length,
      work: experience.filter((j) => j.type === "work").length,
      internship: experience.filter((j) => j.type === "internship").length,
      training: experience.filter((j) => j.type === "training").length,
    };
  }, []);

  const visibleExperience = useMemo(
    () => (filter === "all" ? experience : experience.filter((j) => j.type === filter)),
    [filter]
  );

  return (
    <>
      <section id="experience" className="section-padding section-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag="Experience"
            title="Work History"
            subtitle="Roles across software development, web hosting, C# engineering competitions, design, and college administration."
          />

          {/* Live GitHub stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <GlassCard className="!p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2CA46] text-black">
                    <Github className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-[var(--text-primary)]">
                      Live GitHub Profile
                    </p>
                    <a
                      href={github?.profileUrl ?? githubProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold gold-accent-text hover:underline"
                    >
                      @{github?.username ?? "pindhe"}
                    </a>
                  </div>
                </div>
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin gold-accent-text" />
                ) : (
                  <span className="text-xs font-medium theme-text-muted">
                    Member since {github?.memberSince ?? "—"}
                  </span>
                )}
              </div>

              {!loading && github && (
                <>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { icon: GitBranch, label: "Repositories", value: github.repos },
                      { icon: Star, label: "Total Stars", value: `${github.stars}+` },
                      { icon: Users, label: "Followers", value: github.followers },
                      { icon: Briefcase, label: "Following", value: github.following },
                    ].map(({ icon: Icon, label, value }) => (
                      <div
                        key={label}
                        className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-3.5 text-center"
                      >
                        <Icon className="mx-auto h-4 w-4 gold-accent-text" />
                        <p className="mt-1.5 font-heading text-lg font-bold tabular-nums text-[var(--text-primary)]">
                          {value}
                        </p>
                        <p className="text-[11px] font-medium theme-text-muted">{label}</p>
                      </div>
                    ))}
                  </div>

                  {github.topLanguages.length > 0 && (
                    <p className="mt-4 text-xs font-medium theme-text-muted">
                      <span className="font-semibold text-[var(--text-primary)]">Top languages: </span>
                      {github.topLanguages.map((lang) => `${lang.name} (${lang.count})`).join(" · ")}
                    </p>
                  )}

                  {github.bio && (
                    <p className="mt-3 text-sm italic theme-text-secondary">
                      &ldquo;{github.bio}&rdquo;
                    </p>
                  )}
                </>
              )}
            </GlassCard>
          </motion.div>

          {/* Role Filter Bar */}
          <div className="mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1.5">
              {filterTabs.map((tab) => (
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
                  <span className="ml-1.5 tabular-nums opacity-75">({counts[tab.id]})</span>
                </button>
              ))}
            </div>
            <p className="text-xs font-medium theme-text-muted">
              <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                {visibleExperience.length}
              </span>{" "}
              documented engagements
            </p>
          </div>

          {/* Timeline */}
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-6 top-0 hidden h-full w-px bg-[var(--border-default)] md:block" />

            <div className="space-y-6">
              {visibleExperience.map((job, i) => {
                const Icon = job.type === "training" ? Award : Briefcase;
                return (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="relative md:pl-16"
                  >
                    <div
                      className={cn(
                        "absolute left-[18px] top-7 hidden h-3.5 w-3.5 rounded-full border-2 bg-[var(--bg-base)] md:block",
                        job.period.includes("Present") ? "border-[#16A34A]" : "border-[#F2CA46]"
                      )}
                    />

                    <GlassCard className="group">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-semibold uppercase tracking-wider gold-accent-text">
                                {typeLabels[job.type]}
                              </span>
                              {job.period.includes("Present") && (
                                <>
                                  <span className="theme-text-muted" aria-hidden>·</span>
                                  <span className="font-semibold text-[#16A34A]">Active</span>
                                </>
                              )}
                            </div>
                            <h3 className="mt-0.5 font-heading text-lg font-bold text-[var(--text-primary)]">
                              {job.role}
                            </h3>
                            <p className="text-sm font-semibold theme-text-secondary">{job.company}</p>
                            <p className="mt-1 flex items-center gap-1 text-xs theme-text-muted">
                              <MapPin className="h-3 w-3" /> {job.location}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums theme-text-muted">
                          <Calendar className="h-3.5 w-3.5 gold-accent-text" />
                          {job.period}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed theme-text-secondary">
                        {job.description}
                      </p>

                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {job.achievements.map((a) => (
                          <li key={a} className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 gold-accent-text" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>

                      {job.link && (
                        <a
                          href={job.link}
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
                );
              })}
            </div>
          </div>

          {/* Professional References from CV */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mt-14 max-w-4xl"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] gold-accent-text">
                  Endorsements
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)]">
                  Professional References
                </h3>
              </div>
              <span className="text-xs font-medium theme-text-muted">
                Verified contacts from CV
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {references.map((ref) => (
                <GlassCard key={ref.id} className="group !p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] text-[var(--text-primary)] transition-colors group-hover:border-[#F2CA46] group-hover:bg-[#F2CA46] group-hover:text-black">
                        <UserCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="font-heading text-base font-bold text-[var(--text-primary)]">
                          {ref.name}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold gold-accent-text">
                          {ref.title} · {ref.relationship}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed theme-text-secondary">
                    <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 theme-text-muted" />
                    <span>{ref.organization}</span>
                  </p>
                  <a
                    href={`tel:+252${ref.phone.replace(/\s+/g, "").replace(/^0/, "")}`}
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums theme-text-muted transition-colors hover:text-[#F2CA46]"
                  >
                    <Phone className="h-3.5 w-3.5 gold-accent-text" />
                    {ref.phone}
                  </a>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Recent GitHub activity */}
          {!loading && github && github.recentRepos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto mt-12 max-w-4xl"
            >
              <h3 className="mb-5 text-center font-heading text-lg font-bold text-[var(--text-primary)]">
                Recent GitHub Activity
              </h3>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {github.recentRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={`https://github.com/pindhe/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card flex items-center justify-between !rounded-xl p-4"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="truncate font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {repo.name}
                      </p>
                      <p className="mt-0.5 text-[11px] theme-text-muted">Updated {repo.updated}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 text-xs theme-text-muted">
                      {repo.language && <span>{repo.language}</span>}
                      {repo.stars > 0 && (
                        <span className="flex items-center gap-0.5 tabular-nums">
                          <Star className="h-3 w-3 fill-[#F2CA46] text-[#F2CA46]" />
                          {repo.stars}
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Education />
    </>
  );
}
