import { put, list } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";

export type StoredBuilderCard = {
  id: string;
  name: string;
  role: string;
  builderClass: string;
  currentlyShipping?: string;
  buildSignal?: string[];
  pngUrl: string;
  createdAt: string;
};

const hasBlobToken = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

// Local dev fallback only — Vercel's serverless filesystem is ephemeral in
// production, so this path is never relied on once BLOB_READ_WRITE_TOKEN is
// configured (which it must be for real public sharing on Vercel).
const LOCAL_DIR = path.join(process.cwd(), ".local-builder-store");

async function ensureLocalDir() {
  await fs.mkdir(LOCAL_DIR, { recursive: true });
}

export async function saveBuilderCard(params: {
  id: string;
  name: string;
  role: string;
  builderClass: string;
  currentlyShipping?: string;
  buildSignal?: string[];
  pngBuffer: Buffer;
}): Promise<StoredBuilderCard> {
  const { id, pngBuffer, ...meta } = params;

  if (hasBlobToken()) {
    const pngBlob = await put(`builders/${id}.png`, pngBuffer, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "image/png",
    });

    const record: StoredBuilderCard = {
      id,
      ...meta,
      pngUrl: pngBlob.url,
      createdAt: new Date().toISOString(),
    };

    await put(`builders/${id}.json`, JSON.stringify(record), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });

    return record;
  }

  // Local fallback for development without a Blob token configured.
  await ensureLocalDir();
  const pngPath = path.join(LOCAL_DIR, `${id}.png`);
  await fs.writeFile(pngPath, pngBuffer);
  const record: StoredBuilderCard = {
    id,
    ...meta,
    pngUrl: `/api/builder/${id}/image`,
    createdAt: new Date().toISOString(),
  };
  await fs.writeFile(path.join(LOCAL_DIR, `${id}.json`), JSON.stringify(record));
  return record;
}

export async function getBuilderCard(id: string): Promise<StoredBuilderCard | null> {
  if (hasBlobToken()) {
    const { blobs } = await list({ prefix: `builders/${id}.json` });
    const match = blobs.find((b) => b.pathname === `builders/${id}.json`);
    if (!match) return null;
    const res = await fetch(match.url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as StoredBuilderCard;
  }

  try {
    const jsonPath = path.join(LOCAL_DIR, `${id}.json`);
    const raw = await fs.readFile(jsonPath, "utf-8");
    return JSON.parse(raw) as StoredBuilderCard;
  } catch {
    return null;
  }
}

export async function getLocalBuilderPng(id: string): Promise<Buffer | null> {
  try {
    return await fs.readFile(path.join(LOCAL_DIR, `${id}.png`));
  } catch {
    return null;
  }
}
