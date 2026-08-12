import { NextRequest, NextResponse } from "next/server";
import { getBuilderCard } from "@/lib/share/builderStore";

export const runtime = "nodejs";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const record = await getBuilderCard(id);
  if (!record) {
    return NextResponse.json({ error: "Builder card not found." }, { status: 404 });
  }
  return NextResponse.json(record);
}
