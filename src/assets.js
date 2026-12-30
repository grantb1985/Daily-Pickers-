const rawBase = import.meta.env.BASE_URL || "./";
const BASE = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export function assetUrl(path) {
  if (!path || /^(https?:|data:|blob:)/i.test(path)) return path;
  if (path.startsWith(BASE)) return path;

  const imagesAt = path.indexOf("/images/");
  if (imagesAt !== -1) return `${BASE}${path.slice(imagesAt + 1)}`;

  return `${BASE}${path.replace(/^\.\//, "").replace(/^\//, "")}`;
}
