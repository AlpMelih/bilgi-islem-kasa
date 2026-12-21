import { readFile } from 'node:fs/promises'
import path from 'node:path'

const dist = path.join(import.meta.dirname, '..', 'dist')
const turler = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }

export function json(res, kod, veri) {
  res.writeHead(kod, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(veri))
}

export async function govdeOku(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) throw new Error('Geçersiz istek.')
  req.setEncoding('utf8')
  let metin = ''
  for await (const parca of req) metin += parca
  return JSON.parse(metin)
}

export async function dosyaSun(res, yol) {
  const dosya = path.join(dist, yol === '/' ? 'index.html' : yol)
  if (!dosya.startsWith(dist + path.sep)) return json(res, 404, {})
  const icerik = await readFile(dosya)
  res.writeHead(200, { 'Content-Type': turler[path.extname(dosya)] || 'application/octet-stream' })
  res.end(icerik)
}
