import { useState } from 'react'
import Tablo from '../components/Tablo.jsx'

export default function PersonelSayfasi({ veri, ekle, sil }) {
  const [ad, setAd] = useState('')

  async function gonder(e) {
    e.preventDefault()
    if (await ekle('personel', { ad_soyad: ad })) setAd('')
  }

  return (
    <>
      <form className="satir" onSubmit={gonder}>
        <input required placeholder="Ad soyad" value={ad} onChange={e => setAd(e.target.value)} />
        <button className="ana">Personel ekle</button>
      </form>
      <Tablo bos="Henüz personel yok." basliklar={['Ad soyad', '']}
        satirlar={veri.personeller.map(p => [p.id, p.ad_soyad,
          <button onClick={() => sil('personel', p.id)}>Sil</button>])} />
    </>
  )
}
