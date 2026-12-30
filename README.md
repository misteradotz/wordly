# CB Office

CB Office adalah aplikasi Office ringan untuk Chromebook dengan dua modul:

- **CB.Word** — dokumen setara fungsi inti Word, termasuk mail merge.
- **CB.Excel** — spreadsheet setara fungsi inti Excel, termasuk formula dan diagram/chart.

Target perangkat awal: Samsung Chromebook 4. Aplikasi dirancang sebagai web/PWA ringan yang bisa dipasang di ChromeOS, dengan kemungkinan APK pembungkus pada tahap berikutnya.

## Prinsip

- Ringan untuk Chromebook kelas hemat.
- UI/UX familiar seperti Office terbaru, tetapi tidak menyusahkan pengguna.
- Nama, logo, ikon, dan detail visual dibuat sendiri; bukan produk Microsoft.
- Kompatibel file umum `.docx`, `.xlsx`, `.csv`, dan ekspor PDF.
- Mail merge menghubungkan CB.Word dengan data CB.Excel/.xlsx/.csv.
- Shortcut keyboard utama dipertahankan, disesuaikan dengan bentrok browser/ChromeOS.

## Struktur repo

```text
cb-office/
  docs/
    daftar-fitur.md
    rencana-build.md
  src/
    cb-word/
    cb-excel/
    shared/
  tests/
  .github/workflows/
```

## Status

Tahap persiapan repo dan rencana build. Prototipe belum dimulai.

## Dokumen

- [Daftar fitur](docs/daftar-fitur.md)
- [Rencana build](docs/rencana-build.md)
- [Changelog](CHANGELOG.md)

## Alur update

1. Kerjakan fitur/perbaikan di branch kerja.
2. Jalankan tes/build.
3. Commit dengan pesan jelas, misalnya `feat(cb-word): mail merge preview`.
4. Push ke GitHub.
5. Merge ke `main` setelah uji dasar lolos.
6. Deploy web/PWA dari `main`.
7. Catat versi di `CHANGELOG.md`.
