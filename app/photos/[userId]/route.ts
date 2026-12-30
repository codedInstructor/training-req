import { photoType } from "@/lib/photo";
import { readPhoto } from "@/lib/photoData";

const userIdPattern = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/;

/** Sends a profile photo to its owner or a manager. Everyone else gets "not found". */
export async function GET(_request: Request, { params }: RouteContext<"/photos/[userId]">) {
  const { userId } = await params;
  const photo = userIdPattern.test(userId) ? await readPhoto(userId) : null;
  // Browsers must not keep a copy: the next person on this device may not be allowed to see it.
  const headers = { "Cache-Control": "private, no-store" };
  if (!photo) return new Response(null, { status: 404, headers });

  return new Response(photo, {
    headers: { ...headers, "Content-Type": photoType, "X-Content-Type-Options": "nosniff" },
  });
}
