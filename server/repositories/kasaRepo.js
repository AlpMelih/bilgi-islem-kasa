import { db } from '../db.js'

export const bakiye = () => db.prepare(`
  SELECT (SELECT COALESCE(SUM(tutar), 0) FROM para_giris)
       - (SELECT COALESCE(SUM(tutar), 0) FROM para_cikis) AS k`).get().k
