const ABSOLUTE_URL_PATTERN = /^(?:[a-z]+:)?\/\//i

export function resolveAssetPath(path) {
  if (!path) {
    return path
  }

  if (
    ABSOLUTE_URL_PATTERN.test(path) ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path
  }

  let cleanPath = path.trim()

  if (cleanPath.startsWith('./')) {
    cleanPath = cleanPath.slice(2)
  }

  cleanPath = cleanPath.replace(/^\/+/, '')

  return `${import.meta.env.BASE_URL}${cleanPath}`
}
