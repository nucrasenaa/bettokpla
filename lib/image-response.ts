import { readFile } from "node:fs/promises";
import path from "node:path";

export async function catalogImageResponse() {
  const image = await readFile(path.join(process.cwd(), "public", "og-image.png"));
  return new Response(new Uint8Array(image), {
    headers: {
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Type": "image/png",
    },
  });
}
