import { db } from '../db.js'

export const donemListesi = (yil, ay) => db.prepare(`
  SELECT p.id, p.ad_soyad, COALESCE(SUM(g.tutar), 0) AS odenen, COALESCE(MAX(g.istenen), 0) AS hedef
  FROM personeller p
  LEFT JOIN para_giris g ON g.personel_id = p.id AND g.yil = ? AND g.ay = ?
  GROUP BY p.id ORDER BY p.ad_soyad`).all(yil, ay)
export const adVarMi = ad => Boolean(db.prepare('SELECT 1 FROM personeller WHERE ad_soyad = ?').get(ad))
export const odemesiVarMi = id => Boolean(db.prepare('SELECT 1 FROM para_giris WHERE personel_id = ?').get(id))
export const ekle = ad => { db.prepare('INSERT INTO personeller (ad_soyad) VALUES (?)').run(ad) }
export const sil = id => { db.prepare('DELETE FROM personeller WHERE id = ?').run(id) }
