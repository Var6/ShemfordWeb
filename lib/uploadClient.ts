/**
 * Browser-side helper for POST /api/upload, shared by the admin pages.
 *
 * - Shrinks big photos first (hosts reject request bodies over ~4.5 MB).
 * - Always throws an Error with a readable message instead of failing silently.
 */

const MAX_BYTES = 1_500_000;

export async function shrinkImage(original: File): Promise<File> {
  if (!original.type.startsWith("image/") || original.type === "image/gif") return original;
  if (original.size <= MAX_BYTES) return original;

  try {
    const bitmap = await createImageBitmap(original);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");

    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );

    if (!blob) return original;

    return new File([blob], original.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return original;
  }
}

export type UploadedFile = { url: string; name: string };

export async function uploadFiles(files: File[]): Promise<UploadedFile[]> {
  const uploaded: UploadedFile[] = [];

  // One request per file keeps every request under the host's body-size limit.
  for (const original of files) {
    const file = await shrinkImage(original);

    if (file.size > 4_000_000) {
      throw new Error(`"${original.name}" is too large (max about 4 MB). Please use a smaller file.`);
    }

    const body = new FormData();

    body.append("files", file);

    let res: Response;

    try {
      res = await fetch("/api/upload", { method: "POST", body });
    } catch {
      throw new Error("Network error while uploading. Check your connection and try again.");
    }

    const data = await res.json().catch(() => null);

    if (res.status === 401) throw new Error("Your session expired. Please log in again.");
    if (!res.ok || !data?.url) {
      throw new Error(data?.error || `Upload of "${original.name}" failed. Please try again.`);
    }

    uploaded.push({ url: data.url, name: data.name ?? original.name });
  }

  return uploaded;
}
