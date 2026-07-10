export function withBasePath(path: string) {
  if (!path) return path;

  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim();

  if (!basePath) {
    return normalizedPath;
  }

  return normalizedPath.startsWith(basePath)
    ? normalizedPath
    : `${basePath}${normalizedPath}`;
}
