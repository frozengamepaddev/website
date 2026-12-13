/**
 * Resolves a public asset path cleanly under both local dev (`/`)
 * and GitHub Pages subpath deployment (`/website/`).
 */
export function resolveAssetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.startsWith('/')
    ? relativePath.slice(1)
    : relativePath;
  return `${normalizedBase}${normalizedPath}`;
}
