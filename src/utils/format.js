export const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
export const tl = k => (k / 100).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })
export const bugun = () => new Date().toLocaleDateString('sv-SE')
export const toplam = liste => liste.reduce((t, x) => t + x.tutar, 0)
