import files from 'virtual:media'

const key = (p) => p.replace(/\.[^./]+$/, '').toLowerCase()
const index = new Map(files.map(([f, url]) => [key(f), url]))

// findImage('/images/taksu', '/Projects/1 ED') returns the first one that exists, in any format.
export const findImage = (...paths) => {
  for (const p of paths) if (p && index.has(key(p))) return index.get(key(p))
  return null
}
