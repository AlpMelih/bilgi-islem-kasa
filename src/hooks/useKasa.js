import { useEffect, useState } from 'react'
import { kasaApi } from '../api/kasaApi.js'

const BOS = { kasa: 0, personeller: [], girisler: [], cikislar: [] }

export function useKasa(yil, ay) {
  const [veri, setVeri] = useState(BOS)
  const [surum, setSurum] = useState(0)

  useEffect(() => {
    let gecerli = true
    kasaApi.veri(yil, ay)
      .then(v => gecerli && setVeri(v))
      .catch(e => gecerli && alert(e.message))
    return () => { gecerli = false }
  }, [yil, ay, surum])

  async function calistir(islem) {
    try {
      await islem()
      setSurum(s => s + 1)
      return true
    } catch (e) {
      alert(e.message)
      return false
    }
  }
  const ekle = (tur, kayit) => calistir(() => kasaApi.ekle(tur, kayit))
  const sil = (tur, id) => confirm('Kayıt silinsin mi?') && calistir(() => kasaApi.sil(tur, id))

  return { veri, ekle, sil }
}
