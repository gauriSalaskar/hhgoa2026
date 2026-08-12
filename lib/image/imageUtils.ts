export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20MB

export const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/heic",
  "image/heif",
];

export const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".heic", ".heif"];

export class UploadError extends Error {
  code: "unsupported-format" | "too-large" | "heic-failed" | "decode-failed";
  constructor(code: UploadError["code"], message: string) {
    super(message);
    this.code = code;
    this.name = "UploadError";
  }
}

export function isAcceptedFile(file: File): boolean {
  const name = file.name.toLowerCase();
  const typeOk = ACCEPTED_TYPES.includes(file.type.toLowerCase());
  const extOk = ACCEPTED_EXTENSIONS.some((ext) => name.endsWith(ext));
  return typeOk || extOk;
}

export function validateFile(file: File): void {
  if (!isAcceptedFile(file)) {
    throw new UploadError(
      "unsupported-format",
      "That format isn't supported yet. Try JPG, PNG or HEIC."
    );
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new UploadError(
      "too-large",
      "That photo is a little too large. Try a smaller image."
    );
  }
}

/** Loads a File/Blob into an HTMLImageElement (decoded, ready for Canvas). */
export function loadImageFromFile(file: File | Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new UploadError("decode-failed", "We couldn't read that photo. Try a different file."));
    };
    img.src = url;
  });
}
