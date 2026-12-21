import ParaAlFormu from '../components/ParaAlFormu.jsx'
import Tablo from '../components/Tablo.jsx'
import { AYLAR, tl } from '../utils/format.js'

function durum(p) {
  if (!p.odenen) return <span className="vermedi">Vermedi</span>
  if (p.odenen < p.hedef) return <span className="vermedi">Eksik: {tl(p.hedef - p.odenen)}</span>
  return <span className="verdi">Verdi</span>
}

export default function AidatSayfasi({ donem, veri, ekle, sil }) {
  const { personeller, girisler } = veri
  const verenler = personeller.filter(p => p.odenen > 0).length
  return (
    <>
      <h2>Para al</h2>
      <ParaAlFormu key={`${donem.yil}-${donem.ay}`} personeller={personeller}
        onKaydet={form => ekle('giris', { ...form, ...donem })} />

      <h2>{AYLAR[donem.ay - 1]} {donem.yil}: {verenler} kişi verdi, {personeller.length - verenler} kişi vermedi</h2>
      <Tablo bos="Önce Personeller sekmesinden personel ekleyin." basliklar={['Personel', 'Verdiği', 'Durum']}
        satirlar={personeller.map(p => [p.id, p.ad_soyad, tl(p.odenen), durum(p)])} />

      <h2>Girişler</h2>
      <Tablo bos="Bu ay için giriş yok."
        basliklar={['Tarih', 'Personel', 'İstenen', 'Verilen', 'Para üstü', 'Kasaya giren', 'Not', '']}
        satirlar={girisler.map(g => [g.id, g.tarih, g.ad_soyad, tl(g.istenen), tl(g.verilen),
          tl(g.verilen - g.tutar), tl(g.tutar), g.notu,
          <button onClick={() => sil('giris', g.id)}>Sil</button>])} />
    </>
  )
}
