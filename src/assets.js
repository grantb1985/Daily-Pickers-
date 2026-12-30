const BASE = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function assetUrl(path) {
  if (!path || /^(https?:|data:|blob:)/i.test(path)) return path;
  if (path.startsWith(BASE)) return path;

  const imagesAt = path.indexOf("/images/");
  if (imagesAt !== -1) return `${BASE}${path.slice(imagesAt + 1)}`;

  return `${BASE}${path.replace(/^\.\//, "").replace(/^\//, "")}`;
}
