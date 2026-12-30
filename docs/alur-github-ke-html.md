# Alur GitHub ke Satu File HTML

Keputusan: kode sumber tetap terpisah di GitHub agar mudah dikembangkan, hasil akhir diekspor menjadi satu file HTML untuk dipakai/dibagikan.

## Struktur sumber

```text
cb-office/
  cb-word/
    index.html
    styles.css
    app.js
    manifest.webmanifest
    sw.js
    README.md
  docs/
  scripts/
    export-single-html.py
  dist/
    cb-word.html
```

## Alur update

1. Kembangkan CB.Word di `cb-word/` sebagai file terpisah.
2. Uji fitur yang berubah dan fitur terkait.
3. Commit dengan pesan jelas, misalnya `feat(cb-word): open and save docx`.
4. Push ke repo privat `misteradotz/cb-office` branch `main` setelah repo dipilih untuk akses Muse.
5. GitHub Actions memeriksa struktur repo.
6. Ekspor satu file HTML dengan `python3 scripts/export-single-html.py`.
7. Bagikan `dist/cb-word.html` untuk dibuka langsung di Chromebook.
8. APK, bila dibuat, adalah pembungkus dari aplikasi web/PWA yang sama.

## Status

- Repo lokal dan struktur sumber sudah siap.
- Repo GitHub privat `misteradotz/cb-office` sudah dibuat kosong.
- Push masih menunggu repo `cb-office` dipilih untuk akses Muse.
- Ekspor satu file HTML lokal sudah bisa dibuat dengan script.
- Uji semua fitur dan buka/simpan `.docx` sedang berjalan di versi aplikasi web; hasilnya perlu disinkronkan kembali ke kode sumber sebelum push final.
