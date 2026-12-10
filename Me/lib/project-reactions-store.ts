import { existsSync, promises as fs } from "fs";
import path from "path";

export type ReactionType = "like" | "love";
export type ProjectReactionCounts = { like: number; love: number };
export type ReactionStoreMap = Record<string, ProjectReactionCounts>;

const REDIS_KEY = encodeURIComponent("pindhe:project-reactions");

function resolveReactionsFile(): string {
  const localData = path.join(process.cwd(), "data", "project-reactions.json");
  if (existsSync(localData)) return localData;
  const nestedData = path.join(process.cwd(), "Me", "data", "project-reactions.json");
  if (existsSync(nestedData)) return nestedData;
  const parentData = path.resolve(process.cwd(), "..", "..", "data", "project-reactions.json");
  if (existsSync(parentData)) return parentData;
  return localData;
}

const FILE = resolveReactionsFile();

const memory = globalThis as {
  __pindheProjectReactions?: ReactionStoreMap;
  __pindheProjectReactionLock?: Promise<ReactionStoreMap>;
};

function redisAuth() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function redisGet(): Promise<ReactionStoreMap | null> {
  const redis = redisAuth();
  if (!redis) return null;
  try {
    const res = await fetch(`${redis.url}/GET/${REDIS_KEY}`, {
      headers: { Authorization: `Bearer ${redis.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data.result) return null;
    return normalizeMap(JSON.parse(data.result));
  } catch {
    return null;
  }
}

async function redisSet(map: ReactionStoreMap): Promise<void> {
  const redis = redisAuth();
  if (!redis) return;
  try {
    await fetch(`${redis.url}/SET/${REDIS_KEY}/${encodeURIComponent(JSON.stringify(map))}`, {
      headers: { Authorization: `Bearer ${redis.token}` },
      cache: "no-store",
    });
  } catch {
    /* ignore redis write error */
  }
}

function normalizeCount(val: unknown): number {
  const n = Number(val);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
}

function normalizeMap(raw: unknown): ReactionStoreMap {
  if (!raw || typeof raw !== "object") return {};
  const out: ReactionStoreMap = {};
  for (const [repo, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!repo || typeof val !== "object" || val === null) continue;
    const entry = val as { like?: unknown; love?: unknown };
    out[repo] = {
      like: normalizeCount(entry.like),
      love: normalizeCount(entry.love),
    };
  }
  return out;
}

async function readFileMap(): Promise<ReactionStoreMap> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return normalizeMap(JSON.parse(raw));
  } catch {
    return {};
  }
}

async function writeFileMap(map: ReactionStoreMap) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(map, null, 2), "utf8");
}

function cloneMap(map: ReactionStoreMap): ReactionStoreMap {
  const out: ReactionStoreMap = {};
  for (const [k, v] of Object.entries(map)) {
    out[k] = { like: v.like, love: v.love };
  }
  return out;
}

export async function getProjectReactions(): Promise<ReactionStoreMap> {
  const redisVal = await redisGet();
  if (redisVal) {
    memory.__pindheProjectReactions = cloneMap(redisVal);
    return redisVal;
  }
  const fileMap = await readFileMap();
  if (memory.__pindheProjectReactions) {
    const merged: ReactionStoreMap = cloneMap(fileMap);
    for (const [repo, memVal] of Object.entries(memory.__pindheProjectReactions)) {
      const cur = merged[repo] ?? { like: 0, love: 0 };
      merged[repo] = {
        like: Math.max(cur.like, memVal.like),
        love: Math.max(cur.love, memVal.love),
      };
    }
    memory.__pindheProjectReactions = cloneMap(merged);
    return merged;
  }
  memory.__pindheProjectReactions = cloneMap(fileMap);
  return fileMap;
}

async function updateProjectReactionInner(
  repo: string,
  type: ReactionType,
  delta: 1 | -1
): Promise<ReactionStoreMap> {
  const map = cloneMap(await getProjectReactions());
  const current = map[repo] ?? { like: 0, love: 0 };
  map[repo] = {
    like: type === "like" ? Math.max(0, current.like + delta) : current.like,
    love: type === "love" ? Math.max(0, current.love + delta) : current.love,
  };
  memory.__pindheProjectReactions = cloneMap(map);

  await redisSet(map);
  try {
    await writeFileMap(map);
  } catch {
    /* read-only hosts still keep the in-memory map */
  }
  return map;
}

export function updateProjectReaction(
  repo: string,
  type: ReactionType,
  delta: 1 | -1
): Promise<ReactionStoreMap> {
  const prev = memory.__pindheProjectReactionLock ?? Promise.resolve({} as ReactionStoreMap);
  const run = prev.then(
    () => updateProjectReactionInner(repo, type, delta),
    () => updateProjectReactionInner(repo, type, delta)
  );
  memory.__pindheProjectReactionLock = run;
  return run;
}
