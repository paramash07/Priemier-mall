export function normalizeDirectorySearch(value) {
  return String(value ?? '').toLowerCase().replace(/[’'.!]/g, '').trim()
}
