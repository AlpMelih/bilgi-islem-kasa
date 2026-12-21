async function istek(url, method = 'GET', veri) {
  let r
  try {
    r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: veri && JSON.stringify(veri) })
  } catch {
    throw new Error('Sunucuya ulaşılamadı. baslat.bat penceresi açık mı?')
  }
  const cevap = await r.json()
  if (!r.ok) throw new Error(cevap.hata)
  return cevap
}

export const kasaApi = {
  veri: (yil, ay) => istek(`/api/veri?yil=${yil}&ay=${ay}`),
  ekle: (tur, veri) => istek(`/api/${tur}`, 'POST', veri),
  sil: (tur, id) => istek(`/api/${tur}/${id}`, 'DELETE'),
}
