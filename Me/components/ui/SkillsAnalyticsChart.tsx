"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, TrendingUp } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

export type DomainChartPoint = {
  id: string;
  domain: string;
  avgLevel: number;
  skillsCount: number;
  years: number;
};

type ExperiencePoint = {
  year: string;
  milestone: string;
  proficiency: number;
  domains: number;
};

type TechSharePoint = {
  name: string;
  value: number;
  projects: string;
  color: string;
};

const experienceTimelineData: ExperiencePoint[] = [
  { year: "2021", milestone: "Computer & IT Foundations", proficiency: 58, domains: 2 },
  { year: "2022", milestone: "IT Support & Web Basics", proficiency: 68, domains: 3 },
  { year: "2023", milestone: "Software Eng & Databases", proficiency: 78, domains: 5 },
  { year: "2024", milestone: "Full-Stack & Mobile Apps", proficiency: 85, domains: 6 },
  { year: "2025", milestone: "AI Systems & Enterprise Portals", proficiency: 90, domains: 7 },
  { year: "2026", milestone: "Production SaaS, AI & Lead Dev", proficiency: 94, domains: 7 },
];

const techDistributionData: TechSharePoint[] = [
  { name: "Full-Stack Web", value: 38, projects: "Next.js · React · TypeScript", color: "#F2CA46" },
  { name: "Backend & Data", value: 24, projects: "FastAPI · Django · Node · SQL", color: "#D4A71E" },
  { name: "Mobile Apps", value: 20, projects: "Flutter · Dart · Kotlin", color: "#A3A3A3" },
  { name: "AI & IT Systems", value: 18, projects: "Gemini/OpenAI · Networking · CCTV", color: "#525252" },
];

type TooltipEntry = {
  name?: string;
  value?: number;
  payload?: {
    domain?: string;
    avgLevel?: number;
    skillsCount?: number;
    years?: number;
    year?: string;
    milestone?: string;
    proficiency?: number;
    domains?: number;
    projects?: string;
  };
};

function DomainTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-xl border border-[#F2CA46]/45 bg-[#111111] px-3.5 py-2.5 text-xs text-white shadow-xl">
      <p className="font-heading font-bold text-[#F2CA46]">{item.domain}</p>
      <p className="mt-1 font-mono tabular-nums text-neutral-200">
        Proficiency: <span className="font-bold text-white">{item.avgLevel}%</span>
      </p>
      <p className="font-mono tabular-nums text-neutral-300">
        Skills: {item.skillsCount} · Experience: {item.years}+ yrs
      </p>
    </div>
  );
}

function ExperienceTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-xl border border-[#F2CA46]/45 bg-[#111111] px-3.5 py-2.5 text-xs text-white shadow-xl">
      <p className="font-heading font-bold text-[#F2CA46]">
        {item.year} · {item.milestone}
      </p>
      <p className="mt-1 font-mono tabular-nums text-neutral-200">
        Capability Index: <span className="font-bold text-white">{item.proficiency}%</span>
      </p>
      <p className="font-mono tabular-nums text-neutral-300">
        Active Skill Domains: {item.domains}
      </p>
    </div>
  );
}

function TechPieTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
}) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  if (!entry) return null;

  return (
    <div className="rounded-xl border border-[#F2CA46]/45 bg-[#111111] px-3.5 py-2.5 text-xs text-white shadow-xl">
      <p className="font-heading font-bold text-[#F2CA46]">
        {entry.name} ({entry.value}%)
      </p>
      {entry.payload?.projects && (
        <p className="mt-1 text-neutral-300">{entry.payload.projects}</p>
      )}
    </div>
  );
}

export function SkillsAnalyticsChart({
  domainData,
  activeCategory,
  onSelectCategory,
}: {
  domainData: DomainChartPoint[];
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [chartTab, setChartTab] = useState<"domains" | "experience">("domains");

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";
  const axisTickColor = isDark ? "#A3A3A3" : "#525252";
  const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const mutedBarColor = isDark ? "#333333" : "#D4D4D4";

  return (
    <div className="mb-10 grid gap-6 lg:grid-cols-12">
      {/* Left 8 Cols — Interactive Domain Breakdown / Years Progression Chart */}
      <GlassCard className="lg:col-span-8 !p-6" animate={false}>
        <div className="mb-5 flex flex-col gap-3 border-b border-[var(--border-default)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] gold-accent-text">
              Analytics Overview
            </p>
            <h3 className="mt-0.5 font-heading text-lg font-bold text-[var(--text-primary)]">
              {chartTab === "domains"
                ? "Proficiency by Skill Domain"
                : "4+ Years Engineering Progression (2021–2026)"}
            </h3>
          </div>

          <div className="inline-flex self-start rounded-xl border border-[var(--border-default)] bg-[var(--bg-base)] p-1">
            <button
              type="button"
              onClick={() => setChartTab("domains")}
              className={cn(
                "tap-fast inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                chartTab === "domains"
                  ? "bg-[#F2CA46] text-black"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Tech Breakdown
            </button>
            <button
              type="button"
              onClick={() => setChartTab("experience")}
              className={cn(
                "tap-fast inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                chartTab === "experience"
                  ? "bg-[#F2CA46] text-black"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Years Growth
            </button>
          </div>
        </div>

        <div className="h-[270px] w-full">
          {!mounted ? (
            <div className="h-full w-full animate-pulse rounded-xl bg-[var(--bg-muted)]" />
          ) : chartTab === "domains" ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={domainData}
                margin={{ top: 10, right: 12, left: -16, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="domain"
                  tick={{ fill: axisTickColor, fontSize: 11, fontWeight: 600 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                  interval={0}
                  angle={-14}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => `${val}%`}
                />
                <Tooltip content={<DomainTooltip />} cursor={{ fill: "rgba(242,202,70,0.08)" }} />
                <Bar
                  dataKey="avgLevel"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={44}
                  onClick={(entry) => {
                    const id = (entry as unknown as DomainChartPoint)?.id;
                    if (id) onSelectCategory(id);
                  }}
                  className="cursor-pointer"
                >
                  {domainData.map((entry) => {
                    const isHighlighted =
                      activeCategory === "all" || activeCategory === entry.id;
                    return (
                      <Cell
                        key={entry.id}
                        fill={isHighlighted ? "#F2CA46" : mutedBarColor}
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={experienceTimelineData}
                margin={{ top: 10, right: 14, left: -16, bottom: 8 }}
              >
                <defs>
                  <linearGradient id="pindheGoldGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F2CA46" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#F2CA46" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: axisTickColor, fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  domain={[40, 100]}
                  tick={{ fill: axisTickColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => `${val}%`}
                />
                <Tooltip content={<ExperienceTooltip />} />
                <Area
                  type="monotone"
                  dataKey="proficiency"
                  stroke="#F2CA46"
                  strokeWidth={2.5}
                  fill="url(#pindheGoldGradient)"
                  activeDot={{ r: 6, fill: "#F2CA46", stroke: "#000000", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <p className="mt-2 text-xs theme-text-muted">
          {chartTab === "domains"
            ? "Click any domain bar to filter the skill matrix below."
            : "Cumulative technical capability across Software Engineering, Mobile, AI, and IT Systems since 2021."}
        </p>
      </GlassCard>

      {/* Right 4 Cols — Technology Focus Split Donut */}
      <GlassCard className="flex flex-col justify-between lg:col-span-4 !p-6" animate={false}>
        <div className="border-b border-[var(--border-default)] pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] gold-accent-text">
            Stack Distribution
          </p>
          <h3 className="mt-0.5 font-heading text-lg font-bold text-[var(--text-primary)]">
            Technology Focus
          </h3>
        </div>

        <div className="relative my-2 h-[185px] w-full">
          {!mounted ? (
            <div className="mx-auto h-40 w-40 animate-pulse rounded-full bg-[var(--bg-muted)]" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={techDistributionData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                  stroke="none"
                >
                  {techDistributionData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<TechPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-heading text-xl font-bold tabular-nums text-[var(--text-primary)]">
              4+ yrs
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider theme-text-muted">
              Full Stack
            </span>
          </div>
        </div>

        <ul className="space-y-2 border-t border-[var(--border-default)] pt-4">
          {techDistributionData.map((item) => (
            <li key={item.name} className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-2 font-medium text-[var(--text-secondary)]">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm"
                  style={{ backgroundColor: item.color }}
                  aria-hidden
                />
                {item.name}
              </span>
              <span className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
                {item.value}%
              </span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}
