import { useState } from 'react'
import { tl } from '../utils/format.js'

const BOS = { personel_id: '', istenen: '', verilen: '', notu: '' }

export default function ParaAlFormu({ personeller, onKaydet }) {
  const [form, setForm] = useState(BOS)
  const fark = Math.round(form.verilen * 100) - Math.round(form.istenen * 100)
  const degis = e => setForm({ ...form, [e.target.name]: e.target.value })

  function personelSec(e) {
    const id = e.target.value
    const p = personeller.find(x => x.id === Number(id))
    const kalan = p && p.odenen > 0 ? p.hedef - p.odenen : 0
    setForm({ ...form, personel_id: id, istenen: kalan > 0 ? String(kalan / 100) : form.istenen })
  }

  async function gonder(e) {
    e.preventDefault()
    if (await onKaydet(form)) setForm({ ...BOS, istenen: form.istenen })
  }

  const para = { type: 'number', min: '0.01', step: '0.01', required: true, onChange: degis }

  return (
    <form className="satir" onSubmit={gonder}>
      <select required value={form.personel_id} onChange={personelSec}>
        <option value="">Personel seçin</option>
        {personeller.map(p => <option key={p.id} value={p.id}>{p.ad_soyad}</option>)}
      </select>
      <input {...para} name="istenen" value={form.istenen} placeholder="İstenen" />
      <input {...para} name="verilen" value={form.verilen} placeholder="Verilen" />
      <input name="notu" value={form.notu} onChange={degis} placeholder="Not" />
      <button className="ana">Kaydet</button>
      {form.istenen && form.verilen && (
        <b className={fark < 0 ? 'vermedi' : 'verdi'}>
          {fark < 0 ? `Eksik: ${tl(-fark)}` : `Para üstü: ${tl(fark)}`}
        </b>
      )}
    </form>
  )
}
