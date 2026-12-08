import { getFeed, type Env } from "../instagram";

export const onRequestGet: PagesFunction<Env> = async ({ params, request, env }) => {
  const { id } = params;
  const missing = () => new Response(null, { status: 404, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
  if (typeof id !== "string" || !/^\d{10,24}$/.test(id)) return missing();

  const key = new Request(new URL(`/api/instagram-image/${id}`, request.url));
  const cached = await caches.default.match(key);
  if (cached) return cached;
  const feed = await getFeed(env, new Request(new URL("/api/instagram", request.url)));
  if (!feed.ok) return missing();
  const { posts } = await feed.json<{ posts: { id: string; mediaUrl?: string }[] }>();
  const mediaUrl = posts.find(post => post.id === id)?.mediaUrl;
  if (!mediaUrl) return missing();

  try {
    const url = new URL(mediaUrl);
    if (url.protocol !== "https:" || !/\.(?:cdninstagram\.com|fbcdn\.net)$/.test(url.hostname)) return missing();
    const image = await fetch(url.href, { redirect: "error" });
    const type = image.headers.get("Content-Type")?.split(";")[0] ?? "";
    if (!image.ok || !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(type)) return missing();
    const response = new Response(image.body, { headers: {
      "Content-Type": type, "Cache-Control": "public, max-age=86400", "X-Robots-Tag": "noindex",
    } });
    await caches.default.put(key, response.clone());
    return response;
  } catch {
    return missing();
  }
};
