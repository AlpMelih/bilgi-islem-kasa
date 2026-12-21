import { db } from '../db.js'

export const donemListesi = (yil, ay) => db.prepare(`
  SELECT g.*, p.ad_soyad FROM para_giris g
  JOIN personeller p ON p.id = g.personel_id
  WHERE g.yil = ? AND g.ay = ? ORDER BY g.id DESC`).all(yil, ay)
export const ekle = g => {
  db.prepare('INSERT INTO para_giris (personel_id, yil, ay, istenen, verilen, tutar, notu) VALUES (?,?,?,?,?,?,?)')
    .run(g.personelId, g.yil, g.ay, g.istenen, g.verilen, Math.min(g.istenen, g.verilen), g.notu)
}
export const sil = id => { db.prepare('DELETE FROM para_giris WHERE id = ?').run(id) }
