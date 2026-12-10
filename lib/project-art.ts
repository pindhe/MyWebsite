import type { ProjectItemCategory } from "@/lib/config";

export interface ProjectArtInput {
  title: string;
  repo: string;
  category: ProjectItemCategory;
  language: string;
  tech: string[];
}

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (Math.imul(31, hash) + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getInitials(title: string): string {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function getPalette(repo: string, category: ProjectItemCategory) {
  const seed = hashString(repo);
  const darkTones: Record<ProjectItemCategory, [string, string]> = {
    webapp: ["#1A1A1A", "#050505"],
    website: ["#151515", "#040404"],
    web: ["#1A1A1A", "#050505"],
    mobile: ["#171717", "#000000"],
    ai: ["#1F1C14", "#0A0A0A"],
    ui: ["#181818", "#050505"],
    desktop: ["#141414", "#000000"],
    backend: ["#111111", "#000000"],
  };

  const [bg1, bg2] = darkTones[category];

  return {
    seed,
    bg1,
    bg2,
    glow: "#F2CA46",
  };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shortTitle(title: string, max = 32): string {
  return title.length > max ? `${title.slice(0, max - 1)}…` : title;
}

/** Clean branded cover — used only when a real product photo cannot load */
export function generateProjectArtSvg(input: ProjectArtInput): string {
  const { title, repo, category, language, tech } = input;
  const palette = getPalette(repo, category);
  const initials = getInitials(title);
  const id = `p-${hashString(repo)}`;
  const chips = tech.slice(0, 3);

  const chipMarkup = chips
    .map((chip, index) => {
      const x = 64 + index * 124;
      return `
    <rect x="${x}" y="368" width="${Math.min(chip.length * 8 + 28, 114)}" height="30" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(242,202,70,0.35)" stroke-width="1"/>
    <text x="${x + 14}" y="388" fill="#FFFFFF" font-size="13" font-family="ui-sans-serif, system-ui">${escapeXml(chip)}</text>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" role="img" aria-label="${escapeXml(title)} cover">
  <defs>
    <linearGradient id="${id}-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg1}"/>
      <stop offset="100%" stop-color="${palette.bg2}"/>
    </linearGradient>
    <radialGradient id="${id}-orb" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${palette.glow}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${palette.glow}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="480" fill="url(#${id}-bg)"/>
  <circle cx="660" cy="90" r="190" fill="url(#${id}-orb)"/>
  <rect x="64" y="64" width="84" height="84" rx="18" fill="#F2CA46"/>
  <text x="106" y="118" text-anchor="middle" fill="#000000" font-size="30" font-weight="700" font-family="ui-sans-serif, system-ui">${escapeXml(initials || "EP")}</text>
  <text x="64" y="198" fill="#F2CA46" font-size="13" letter-spacing="3.2" font-weight="600" font-family="ui-sans-serif, system-ui">${escapeXml(category.toUpperCase())}</text>
  <text x="64" y="246" fill="#FFFFFF" font-size="36" font-weight="700" font-family="ui-sans-serif, system-ui">${escapeXml(shortTitle(title))}</text>
  <text x="64" y="286" fill="#A3A3A3" font-size="16" font-family="ui-sans-serif, system-ui">${escapeXml(repo)} · ${escapeXml(language)}</text>
  ${chipMarkup}
</svg>`;
}

export function getProjectArtDataUri(input: ProjectArtInput): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(generateProjectArtSvg(input))}`;
}
