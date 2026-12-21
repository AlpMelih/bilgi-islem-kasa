import { createServer } from 'node:http'
import { exec } from 'node:child_process'
import { rotalar } from './routes.js'
import { json, govdeOku, dosyaSun } from './http.js'

const sunucu = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    if (!url.pathname.startsWith('/api/')) return await dosyaSun(res, url.pathname)
    const [, , kaynak, id] = url.pathname.split('/')
    const rota = rotalar[`${req.method} ${kaynak}`]
    if (!rota) return json(res, 404, { hata: 'Bulunamadı.' })
    const govde = req.method === 'POST' ? await govdeOku(req) : {}
    json(res, 200, rota({ govde, id: Number(id), sorgu: url.searchParams }) ?? {})
  } catch (e) {
    json(res, e.code === 'ENOENT' ? 404 : 400, { hata: e.message })
  }
})

sunucu.on('error', e => console.error(e.code === 'EADDRINUSE' ? '8000 portu kullanımda.' : e.message))
sunucu.listen(8000, '127.0.0.1', () => {
  console.log('Kasa çalışıyor: http://127.0.0.1:8000')
  if (process.platform === 'win32') exec('start "" http://127.0.0.1:8000')
})
