import { db } from '../db.js'

export const donemListesi = (yil, ay) => db.prepare(
  'SELECT * FROM para_cikis WHERE substr(tarih, 1, 7) = ? ORDER BY tarih DESC, id DESC'
).all(`${yil}-${String(ay).padStart(2, '0')}`)
export const ekle = c => {
  db.prepare('INSERT INTO para_cikis (tutar, tarih, notu) VALUES (?,?,?)').run(c.tutar, c.tarih, c.notu)
}
export const sil = id => { db.prepare('DELETE FROM para_cikis WHERE id = ?').run(id) }
