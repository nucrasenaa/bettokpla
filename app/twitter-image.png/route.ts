import { catalogImageResponse } from "@/lib/image-response";

export const dynamic = "force-static";

export async function GET() {
  return catalogImageResponse();
}
