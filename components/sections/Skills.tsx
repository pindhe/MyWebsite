"use client";

import { useMemo, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  Monitor,
  Server,
  Smartphone,
  Wrench,
  Palette,
  Cpu,
  Users,
  Search,
  Layers,
  Award,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillsAnalyticsChart, type DomainChartPoint } from "@/components/ui/SkillsAnalyticsChart";
import { skills } from "@/lib/config";
import { cn } from "@/lib/utils";

type SkillCategoryMeta = {
  id: string;
  label: string;
  subtitle: string;
  icon: LucideIcon;
  data: string[];
};

const categories: SkillCategoryMeta[] = [
  {
    id: "engineering",
    label: "Engineering",
    subtitle: "Core software architecture, AI workflows, full-stack systems, and security fundamentals.",
    icon: Cpu,
    data: skills.engineering,
  },
  {
    id: "frontend",
    label: "Frontend",
    subtitle: "Responsive interfaces, accessible design systems, and modern React & Next.js apps.",
    icon: Monitor,
    data: skills.frontend,
  },
  {
    id: "backend",
    label: "Backend",
    subtitle: "High-performance APIs, authentication, and relational/NoSQL database engineering.",
    icon: Server,
    data: skills.backend,
  },
  {
    id: "mobile",
    label: "Mobile",
    subtitle: "Cross-platform Flutter apps and native Kotlin Android applications.",
    icon: Smartphone,
    data: skills.mobile,
  },
  {
    id: "design",
    label: "Design & Media",
    subtitle: "Graphic design, content creation, video editing, and digital brand presence.",
    icon: Palette,
    data: skills.design,
  },
  {
    id: "systems",
    label: "IT & Systems",
    subtitle: "Networking, CCTV surveillance, biometric fingerprint access, and IT troubleshooting.",
    icon: Wrench,
    data: skills.systems,
  },
  {
    id: "soft",
    label: "Professional",
    subtitle: "Leadership, project planning, business management, and technical communication.",
    icon: Users,
    data: skills.soft,
  },
];

const skillLevels: Record<string, number> = {
  "Artificial Intelligence (AI)": 88,
  "Full Stack Development": 92,
  "Software Engineering": 90,
  "Web Development": 93,
  "API Development": 88,
  "Cybersecurity Fundamentals": 80,
  "Frontend Development": 92,
  "UI/UX Design": 88,
  React: 92,
  "Next.js": 91,
  TypeScript: 89,
  JavaScript: 91,
  "Tailwind CSS": 94,
  "HTML5 & CSS3": 95,
  "Backend Development": 89,
  "Database Management": 88,
  Python: 88,
  FastAPI: 86,
  Django: 84,
  "Node.js": 88,
  "PHP & Laravel": 83,
  "Java Spring Boot & C#": 82,
  "Mobile App Development": 85,
  Flutter: 84,
  Dart: 84,
  "Kotlin (Android)": 80,
  "React Native": 78,
  "Content Creation": 88,
  "Multimedia & Graphic Design": 86,
  "Digital Marketing": 84,
  "Social Media Management": 85,
  "Media Management": 86,
  "Video Editing": 86,
  "Git & GitHub": 95,
  "Network Administration": 82,
  "CCTV Camera Systems": 86,
  "Fingerprint & Biometric Systems": 85,
  "IT Support & Troubleshooting": 90,
  "Microsoft Office & Excel": 90,
  "Communication Skills": 92,
  "Teamwork & Collaboration": 92,
  "Leadership & Interpersonal Skills": 90,
  "Critical Thinking & Problem Solving": 92,
  "Time Management & Organization": 89,
  "Project Management": 88,
  "Economics & Management": 82,
  "Business Administration": 82,
  "Report Writing & Technical Documentation": 88,
};

const coreTechStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Flutter",
  "Kotlin",
  "Python",
  "FastAPI",
  "Django",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "C#",
  "Figma",
];

function getTierLabel(level: number) {
  if (level >= 90) return "Expert";
  if (level >= 84) return "Advanced";
  return "Proficient";
}

function SkillBar({
  name,
  categoryLabel,
  reduceMotion,
}: {
  name: string;
  categoryLabel?: string;
  reduceMotion: boolean | null;
}) {
  const level = skillLevels[name] ?? 82;
  const tier = getTierLabel(level);

  return (
    <div className="group rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-4 transition-colors hover:border-[#F2CA46]/60">
      <div className="mb-2.5 flex items-start justify-between gap-2">
        <div>
          <span className="text-sm font-semibold text-[var(--text-primary)]">{name}</span>
          {categoryLabel && (
            <p className="mt-0.5 text-[11px] font-medium theme-text-muted">{categoryLabel}</p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-[11px] font-medium theme-text-muted">{tier}</span>
          <span className="font-mono text-xs font-bold tabular-nums gold-accent-text">
            {level}%
          </span>
        </div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
        <motion.div
          className="h-full rounded-full bg-[#F2CA46]"
          initial={reduceMotion ? false : { width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState("engineering");
  const [query, setQuery] = useState("");

  const totalSkills = Object.values(skills).flat().length;
  const current = categories.find((c) => c.id === active) ?? categories[0];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const matches: { name: string; categoryLabel: string }[] = [];
    for (const cat of categories) {
      for (const item of cat.data) {
        if (item.toLowerCase().includes(q) || cat.label.toLowerCase().includes(q)) {
          matches.push({ name: item, categoryLabel: cat.label });
        }
      }
    }
    return matches;
  }, [query]);

  const showAllMode = active === "all";
  const allSkillsFlat = useMemo(
    () =>
      categories.flatMap((cat) =>
        cat.data.map((name) => ({ name, categoryLabel: cat.label }))
      ),
    []
  );

  const domainChartData: DomainChartPoint[] = useMemo(() => {
    const domainYears: Record<string, number> = {
      engineering: 4,
      frontend: 4,
      backend: 3.5,
      mobile: 2.5,
      design: 4,
      systems: 4,
      soft: 4,
    };
    return categories.map((cat) => {
      const avg = Math.round(
        cat.data.reduce((sum, name) => sum + (skillLevels[name] ?? 82), 0) /
          Math.max(cat.data.length, 1)
      );
      return {
        id: cat.id,
        domain: cat.label,
        avgLevel: avg,
        skillsCount: cat.data.length,
        years: domainYears[cat.id] ?? 3,
      };
    });
  }, []);

  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Skills"
          title="Core Skills & Expertise"
          subtitle="Full-stack software engineering, AI workflows, mobile apps, multimedia design, IT security systems, and leadership — aligned with my CV."
        />

        {/* Summary KPI Strip */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Layers, label: "Core Skills", value: `${totalSkills}+` },
            { icon: Cpu, label: "Skill Domains", value: `${categories.length}` },
            { icon: Award, label: "Certifications", value: "20+" },
            { icon: CheckCircle2, label: "Experience", value: "4+ yrs" },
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

        {/* Interactive Recharts Analytics */}
        <SkillsAnalyticsChart
          domainData={domainChartData}
          activeCategory={active}
          onSelectCategory={(id) => {
            setQuery("");
            setActive(id);
          }}
        />

        {/* Category Tabs + Search */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <LayoutGroup id="skills-tabs">
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-elevated)] p-1.5">
              <button
                type="button"
                onClick={() => setActive("all")}
                className={cn(
                  "filter-chip relative isolate inline-flex items-center gap-1.5 !py-1.5",
                  active === "all" && !searchResults
                    ? "text-black"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {active === "all" && !searchResults && (
                  <motion.span
                    layoutId="pindhe-skill-tab"
                    className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span>All</span>
                <span className="tabular-nums opacity-70">({totalSkills})</span>
              </button>

              {categories.map((cat) => {
                const isSelected = active === cat.id && !searchResults;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setActive(cat.id);
                    }}
                    className={cn(
                      "filter-chip relative isolate inline-flex items-center gap-1.5 !py-1.5",
                      isSelected
                        ? "text-black"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="pindhe-skill-tab"
                        className="absolute inset-0 -z-10 rounded-lg bg-[#F2CA46]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <cat.icon className="h-3.5 w-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 theme-text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. Flutter, AI, CCTV)..."
              className="theme-input h-11 w-full pl-10 pr-4 text-sm lg:w-72"
            />
          </div>
        </div>

        {/* Active Panel */}
        <GlassCard className="!p-6 sm:!p-8" animate={false}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2CA46] text-black">
                {searchResults ? (
                  <Search className="h-4 w-4" />
                ) : showAllMode ? (
                  <Layers className="h-4 w-4" />
                ) : (
                  <current.icon className="h-4 w-4" />
                )}
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  {searchResults
                    ? `Search results for "${query.trim()}"`
                    : showAllMode
                    ? "All Core Skills & Competencies"
                    : current.label}
                </h3>
                <p className="text-xs theme-text-muted">
                  {searchResults
                    ? `${searchResults.length} matching skill${searchResults.length === 1 ? "" : "s"} found`
                    : showAllMode
                    ? "Complete multidisciplinary profile across engineering, design, IT, and management."
                    : current.subtitle}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums gold-accent-text">
              {searchResults
                ? `${searchResults.length} items`
                : showAllMode
                ? `${allSkillsFlat.length} skills`
                : `${current.data.length} skills`}
            </span>
          </div>

          {searchResults ? (
            searchResults.length === 0 ? (
              <p className="py-10 text-center text-sm theme-text-muted">
                No skills match &ldquo;{query}&rdquo;. Try another keyword.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((item) => (
                  <SkillBar
                    key={`${item.categoryLabel}-${item.name}`}
                    name={item.name}
                    categoryLabel={item.categoryLabel}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            )
          ) : showAllMode ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allSkillsFlat.map((item) => (
                <SkillBar
                  key={`${item.categoryLabel}-${item.name}`}
                  name={item.name}
                  categoryLabel={item.categoryLabel}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          ) : (
            <div key={current.id} className="grid gap-4 sm:grid-cols-2">
              {current.data.map((skill) => (
                <SkillBar key={skill} name={skill} reduceMotion={reduceMotion} />
              ))}
            </div>
          )}
        </GlassCard>

        {/* Tech Stack Overview Strip */}
        <div className="mt-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] gold-accent-text">
            Core Technology Stack
          </p>
          <p className="mx-auto mt-2 max-w-3xl text-xs font-medium leading-relaxed theme-text-muted sm:text-sm">
            {coreTechStack.join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
