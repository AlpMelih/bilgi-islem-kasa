import { AYLAR, tl, toplam } from '../utils/format.js'

export default function DonemSecici({ donem, onDegis, veri }) {
  const sonYil = new Date().getFullYear() + 1
  const yillar = Array.from({ length: sonYil - 2024 }, (_, i) => 2025 + i)
  return (
    <div className="satir">
      <select value={donem.ay} onChange={e => onDegis({ ...donem, ay: Number(e.target.value) })}>
        {AYLAR.map((a, i) => <option key={a} value={i + 1}>{a}</option>)}
      </select>
      <select value={donem.yil} onChange={e => onDegis({ ...donem, yil: Number(e.target.value) })}>
        {yillar.map(y => <option key={y}>{y}</option>)}
      </select>
      <span>Toplanan: <b>{tl(toplam(veri.girisler))}</b>, harcanan: <b>{tl(toplam(veri.cikislar))}</b></span>
    </div>
  )
}
