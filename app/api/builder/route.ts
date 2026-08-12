import { NextRequest, NextResponse } from "next/server";
import { isValidBuilderId } from "@/lib/builder/generateBuilderId";
import { saveBuilderCard } from "@/lib/share/builderStore";
import { BUILDER_CLASSES, BUILD_SIGNALS } from "@/lib/config";

export const runtime = "nodejs";

function dataUrlToBuffer(dataUrl: string): Buffer {
  const base64 = dataUrl.split(",")[1] ?? "";
  return Buffer.from(base64, "base64");
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { id, name, role, builderClass, currentlyShipping, buildSignal, pngDataUrl } =
    (body ?? {}) as Record<string, unknown>;

  if (typeof id !== "string" || !isValidBuilderId(id)) {
    return NextResponse.json({ error: "Invalid builder id." }, { status: 400 });
  }
  if (typeof name !== "string" || !name.trim() || typeof role !== "string" || !role.trim()) {
    return NextResponse.json({ error: "Name and role are required." }, { status: 400 });
  }
  if (typeof builderClass !== "string" || !(BUILDER_CLASSES as readonly string[]).includes(builderClass)) {
    return NextResponse.json({ error: "Invalid builder class." }, { status: 400 });
  }
  if (typeof pngDataUrl !== "string" || !pngDataUrl.startsWith("data:image/png;base64,")) {
    return NextResponse.json({ error: "Missing generated image." }, { status: 400 });
  }

  const safeBuildSignal = Array.isArray(buildSignal)
    ? buildSignal.filter((s): s is string => typeof s === "string" && (BUILD_SIGNALS as readonly string[]).includes(s))
    : [];

  try {
    const pngBuffer = dataUrlToBuffer(pngDataUrl);
    if (pngBuffer.byteLength === 0 || pngBuffer.byteLength > 15 * 1024 * 1024) {
      return NextResponse.json({ error: "Generated image is invalid or too large." }, { status: 400 });
    }

    const record = await saveBuilderCard({
      id,
      name: name.trim().slice(0, 60),
      role: role.trim().slice(0, 60),
      builderClass,
      currentlyShipping: typeof currentlyShipping === "string" ? currentlyShipping.trim().slice(0, 80) : undefined,
      buildSignal: safeBuildSignal,
      pngBuffer,
    });

    return NextResponse.json({ ok: true, builder: record });
  } catch (err) {
    console.error("Failed to publish builder card", err);
    return NextResponse.json(
      { error: "We couldn't create the share link, but your PNG is ready to download." },
      { status: 500 }
    );
  }
}
