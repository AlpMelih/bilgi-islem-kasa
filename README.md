# Bilgi İşlem Kasa

Çalıştırma: `baslat.bat` (http://127.0.0.1:8000). Veriler `veritabani.db` içinde.
Geliştirme: bir pencerede `npm start`, diğerinde `npm run dev`.

    server/              API ve veritabanı
      index.js           sunucu girişi
      routes.js          uç noktalar ve doğrulama
      repositories/      SQL sorguları (tablo başına bir dosya)
    src/
      api/               sunucu istekleri
      hooks/             veri durumu
      pages/             sekmeler
      components/        ortak parçalar
      utils/             biçimlendirme
