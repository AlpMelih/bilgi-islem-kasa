import { useState } from 'react'
import DonemSecici from './components/DonemSecici.jsx'
import AidatSayfasi from './pages/AidatSayfasi.jsx'
import HarcamaSayfasi from './pages/HarcamaSayfasi.jsx'
import PersonelSayfasi from './pages/PersonelSayfasi.jsx'
import { useKasa } from './hooks/useKasa.js'
import { tl } from './utils/format.js'

const SAYFALAR = { Aidat: AidatSayfasi, Harcamalar: HarcamaSayfasi, Personeller: PersonelSayfasi }

export default function App() {
  const [donem, setDonem] = useState(() => ({ yil: new Date().getFullYear(), ay: new Date().getMonth() + 1 }))
  const [sekme, setSekme] = useState('Aidat')
  const { veri, ekle, sil } = useKasa(donem.yil, donem.ay)
  const Sayfa = SAYFALAR[sekme]

  return (
    <main>
      <header>
        <h1>Bilgi İşlem Kasa</h1>
        <div>Kasadaki para<div className="kasa">{tl(veri.kasa)}</div></div>
      </header>
      <nav className="satir">
        {Object.keys(SAYFALAR).map(s => (
          <button key={s} className={s === sekme ? 'ana' : ''} onClick={() => setSekme(s)}>{s}</button>
        ))}
      </nav>
      {sekme !== 'Personeller' && <DonemSecici donem={donem} onDegis={setDonem} veri={veri} />}
      <Sayfa donem={donem} veri={veri} ekle={ekle} sil={sil} />
    </main>
  )
}
