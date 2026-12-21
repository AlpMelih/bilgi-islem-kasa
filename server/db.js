import { DatabaseSync } from 'node:sqlite'
import path from 'node:path'

export const db = new DatabaseSync(path.join(import.meta.dirname, '..', 'veritabani.db'))

// Tutarlar kuruş (tam sayı) olarak saklanır.
db.exec(`
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS personeller (id INTEGER PRIMARY KEY, ad_soyad TEXT NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS para_giris (id INTEGER PRIMARY KEY, personel_id INTEGER NOT NULL REFERENCES personeller(id),
  yil INTEGER NOT NULL, ay INTEGER NOT NULL, istenen INTEGER NOT NULL, verilen INTEGER NOT NULL,
  tutar INTEGER NOT NULL, tarih TEXT NOT NULL DEFAULT (date('now','localtime')), notu TEXT);
CREATE TABLE IF NOT EXISTS para_cikis (id INTEGER PRIMARY KEY, tutar INTEGER NOT NULL, tarih TEXT NOT NULL, notu TEXT);
`)
