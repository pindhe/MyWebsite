import { existsSync, promises as fs } from "fs";
import crypto from "crypto";
import path from "path";

export type ContactMessageRecord = {
  id: string;
  name: string;
  email: string;
  topic: string;
  budget: string;
  message: string;
  provider: string;
  delivered: boolean;
  createdAt: string;
};

const REDIS_KEY = encodeURIComponent("pindhe:contact-messages");

function resolveContactFile(): string {
  const localData = path.join(process.cwd(), "data", "contact-messages.json");
  if (existsSync(path.join(process.cwd(), "data"))) return localData;
  const nestedData = path.join(process.cwd(), "Me", "data", "contact-messages.json");
  if (existsSync(path.join(process.cwd(), "Me", "data"))) return nestedData;
  const parentData = path.resolve(process.cwd(), "..", "..", "data", "contact-messages.json");
  if (existsSync(path.dirname(parentData))) return parentData;
  return localData;
}

const FILE = resolveContactFile();

const memory = globalThis as {
  __pindheContactMessages?: ContactMessageRecord[];
  __pindheContactLock?: Promise<void>;
};

function redisAuth() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

export function createMessageId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const code = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `MSG-${date}-${code}`;
}

async function readMessages(): Promise<ContactMessageRecord[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessageRecord[]) : [];
  } catch {
    return memory.__pindheContactMessages ?? [];
  }
}

async function writeMessages(list: ContactMessageRecord[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), "utf8");
}

async function appendContactMessageInner(record: ContactMessageRecord): Promise<void> {
  const existing = await readMessages();
  const next = [record, ...existing].slice(0, 500);
  memory.__pindheContactMessages = next;

  const redis = redisAuth();
  if (redis) {
    try {
      await fetch(`${redis.url}/LPUSH/${REDIS_KEY}/${encodeURIComponent(JSON.stringify(record))}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
    } catch {
      /* ignore redis error */
    }
  }

  try {
    await writeMessages(next);
  } catch {
    /* read-only hosts keep in-memory + optional Redis */
  }
}

export function saveContactMessage(record: ContactMessageRecord): Promise<void> {
  const prev = memory.__pindheContactLock ?? Promise.resolve();
  const run = prev.then(
    () => appendContactMessageInner(record),
    () => appendContactMessageInner(record)
  );
  memory.__pindheContactLock = run;
  return run;
}
