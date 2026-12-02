/** Resolve a /public path against Vite's base URL (works on GitHub Pages sub-paths too). */
const BASE = import.meta.env.BASE_URL || '/'
export const asset = (path) => (path && path.startsWith('/') ? BASE + path.slice(1) : path)
