import { useState } from 'react'
import Tablo from '../components/Tablo.jsx'
import { bugun, tl } from '../utils/format.js'

export default function HarcamaSayfasi({ veri, ekle, sil }) {
  const [form, setForm] = useState({ tutar: '', tarih: bugun(), notu: '' })
  const degis = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function gonder(e) {
    e.preventDefault()
    if (await ekle('cikis', form)) setForm({ ...form, tutar: '', notu: '' })
  }

  return (
    <>
      <h2>Harcama ekle</h2>
      <form className="satir" onSubmit={gonder}>
        <input type="date" name="tarih" required value={form.tarih} onChange={degis} />
        <input type="number" name="tutar" min="0.01" step="0.01" required placeholder="Tutar" value={form.tutar} onChange={degis} />
        <input name="notu" placeholder="Not (ör. çay, kahve)" value={form.notu} onChange={degis} />
        <button className="ana">Kaydet</button>
      </form>
      <Tablo bos="Bu ay için harcama yok." basliklar={['Tarih', 'Tutar', 'Not', '']}
        satirlar={veri.cikislar.map(c => [c.id, c.tarih, tl(c.tutar), c.notu,
          <button onClick={() => sil('cikis', c.id)}>Sil</button>])} />
    </>
  )
}
