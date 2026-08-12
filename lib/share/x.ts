import { EVENT, SITE_URL } from "@/lib/config";

export function buildBuilderShareUrl(builderId: string): string {
  return `${SITE_URL}/builder/${builderId}`;
}

export function buildXShareText(params: { name: string; role: string; builderId: string }): string {
  const { name, role, builderId } = params;
  const lines = [
    `🌴 Just framed my builder identity for ${EVENT.name}!`,
    "",
    name || "A builder",
    role || "",
    "",
    "Build. Ship. Repeat. ⚡",
    "",
    "Create yours:",
    buildBuilderShareUrl(builderId),
    "",
    EVENT.hashtags.join(" "),
  ];
  return lines.filter((l, i) => l !== "" || (lines[i - 1] !== "" && i !== lines.length - 1)).join("\n");
}

export function buildXIntentUrl(params: { name: string; role: string; builderId: string }): string {
  const text = buildXShareText(params);
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
}
