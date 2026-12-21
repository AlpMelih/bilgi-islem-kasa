import * as personel from './repositories/personelRepo.js'
import * as giris from './repositories/girisRepo.js'
import * as cikis from './repositories/cikisRepo.js'
import { bakiye } from './repositories/kasaRepo.js'
import { kurus } from './dogrula.js'

export const rotalar = {
  'GET veri': ({ sorgu }) => {
    const yil = Number(sorgu.get('yil'))
    const ay = Number(sorgu.get('ay'))
    return {
      kasa: bakiye(),
      personeller: personel.donemListesi(yil, ay),
      girisler: giris.donemListesi(yil, ay),
      cikislar: cikis.donemListesi(yil, ay),
    }
  },
  'POST personel': ({ govde }) => {
    const ad = String(govde.ad_soyad || '').trim()
    if (!ad) throw new Error('Ad soyad boş olamaz.')
    if (personel.adVarMi(ad)) throw new Error('Bu personel zaten kayıtlı.')
    personel.ekle(ad)
  },
  'POST giris': ({ govde }) => giris.ekle({
    personelId: Number(govde.personel_id),
    yil: Number(govde.yil),
    ay: Number(govde.ay),
    istenen: kurus(govde.istenen),
    verilen: kurus(govde.verilen),
    notu: govde.notu || '',
  }),
  'POST cikis': ({ govde }) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(govde.tarih)) throw new Error('Tarih seçin.')
    cikis.ekle({ tutar: kurus(govde.tutar), tarih: govde.tarih, notu: govde.notu || '' })
  },
  'DELETE personel': ({ id }) => {
    if (personel.odemesiVarMi(id)) throw new Error('Bu personelin ödeme kaydı olduğu için silinemez.')
    personel.sil(id)
  },
  'DELETE giris': ({ id }) => giris.sil(id),
  'DELETE cikis': ({ id }) => cikis.sil(id),
}
