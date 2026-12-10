import { NextResponse } from "next/server";
import { projects } from "@/lib/config";
import {
  getProjectReactions,
  updateProjectReaction,
  type ReactionType,
} from "@/lib/project-reactions-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const noStore = { "Cache-Control": "no-store, must-revalidate" };
const validRepos = new Set(projects.map((p) => p.repo));

export async function GET() {
  try {
    const reactions = await getProjectReactions();
    return NextResponse.json({ reactions }, { headers: noStore });
  } catch {
    return NextResponse.json({ reactions: {} }, { headers: noStore });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      repo?: unknown;
      type?: unknown;
      action?: unknown;
    };

    const repo = typeof body.repo === "string" ? body.repo.trim() : "";
    const type: ReactionType | null =
      body.type === "like" || body.type === "love" ? body.type : null;
    const delta: 1 | -1 = body.action === "remove" ? -1 : 1;

    if (!repo || !validRepos.has(repo) || !type) {
      return NextResponse.json({ error: "Invalid reaction payload" }, { status: 400, headers: noStore });
    }

    const reactions = await updateProjectReaction(repo, type, delta);
    return NextResponse.json(
      { reactions, counts: reactions[repo] ?? { like: 0, love: 0 } },
      { headers: noStore }
    );
  } catch {
    return NextResponse.json({ error: "Failed to save reaction" }, { status: 500, headers: noStore });
  }
}
