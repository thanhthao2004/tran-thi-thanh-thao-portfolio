export const BASE_PATH = "/tran-thi-thanh-thao-portfolio"

export function withBasePath(path: string): string {
  if (!path) return path
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("mailto:")) {
    return path
  }
  const normalized = path.startsWith("/") ? path : `/${path}`
  if (normalized.startsWith(`${BASE_PATH}/`) || normalized === BASE_PATH) {
    return normalized
  }
  return `${BASE_PATH}${normalized}`
}
