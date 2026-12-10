// Serves a folder (default: the built dist/) on a free local port for Playwright:
// the CI guard (scripts/test.mjs), the tap-target audit and the og-card build.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname } from 'node:path'

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }

export async function serveDist(dir = 'dist') {
  const root = resolve(dir)
  const server = createServer(async (req, res) => {
    try {
      const { pathname } = new URL(req.url, 'http://localhost')
      let path = resolve(root, '.' + pathname)
      if (!path.startsWith(root)) { res.writeHead(403); res.end(); return }
      try {
        if ((await stat(path)).isDirectory()) {
          // Match GitHub Pages: a folder URL without its trailing slash is a 301 to the slashed URL.
          if (!pathname.endsWith('/')) { res.writeHead(301, { Location: pathname + '/' }); res.end(); return }
          path = resolve(path, 'index.html')
        }
      } catch { path = resolve(root, 'index.html') }
      const contents = await readFile(path)
      res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream' }); res.end(contents)
    } catch { res.writeHead(404); res.end() }
  })
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  return { server, base: `http://127.0.0.1:${server.address().port}` }
}
