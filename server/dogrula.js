export function kurus(deger) {
  const k = Math.round(Number(deger) * 100)
  if (!(k > 0) || !Number.isSafeInteger(k)) throw new Error('Tutar sıfırdan büyük olmalı.')
  return k
}
