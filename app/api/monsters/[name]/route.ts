import { NextResponse } from "next/server";
import { readMonster } from "@/lib/monsters";

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const monster = readMonster(name);
  if (!monster) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ monster }); // imageUrl, moveVideoUrl含む
}
