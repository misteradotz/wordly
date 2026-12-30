# Rencana Build CB Office — CB.Word dan CB.Excel

Tanggal: 30 Desember 2026  
Target: Samsung Chromebook 4, layar 11,6 inci, RAM 4/6 GB, storage 32/64 GB eMMC.  
Prinsip: satu aplikasi Office ringan, dua modul CB.Word dan CB.Excel, UI/UX familiar seperti Office terbaru tetapi tidak menyusahkan pengguna, nama/logo/ikon sendiri.

## Keputusan dasar

- Satu aplikasi: **CB Office**.
- Modul dokumen: **CB.Word**.
- Modul spreadsheet: **CB.Excel**.
- Mail merge menghubungkan CB.Word dengan data CB.Excel, .xlsx, atau .csv.
- Format awal: web/PWA yang bisa dipasang di ChromeOS.
- APK: tahap berikutnya sebagai pembungkus aplikasi yang sama bila dibutuhkan untuk Android/Chromebook.
- File utama: .docx untuk CB.Word, .xlsx/.csv untuk CB.Excel, ekspor PDF.
- Bahasa antarmuka: Indonesia sederhana dengan istilah Office yang familiar.
- Tidak meniru merek, logo, ikon, atau aset Microsoft.

## Arsitektur ringan

### Frontend
- Aplikasi web satu halaman dengan pemisahan modul.
- Layar awal ringan: dokumen terakhir, template, buat CB.Word, buat CB.Excel.
- Modul CB.Word dan CB.Excel dimuat terpisah saat dibuka, tidak semuanya di awal.
- Fitur berat dimuat saat dibutuhkan: chart, mail merge, ekspor PDF, pembaca/penulis .docx/.xlsx, pivot sederhana.
- Ribbon ringkas, bisa dilipat, tombol cukup besar, panel samping tidak menutup area kerja.
- Shortcut keyboard utama dan Alt+huruf untuk tab ribbon, disesuaikan dengan bentrok browser/ChromeOS.
- Tema terang/gelap.
- Autosave lokal agar dokumen tidak hilang bila tab tertutup.

### Data dan file
- Prototipe: simpan dokumen/spreadsheet di penyimpanan aplikasi, unduh/unggah file.
- CB.Word menyimpan model dokumen terstruktur: paragraf, run teks, style, tabel, gambar, header/footer, section, field mail merge.
- CB.Excel menyimpan workbook terstruktur: sheet, sel, nilai, rumus, format, merge, filter, chart, named range.
- Konversi .docx/.xlsx dilakukan di browser untuk file umum agar ringan dan privat.
- PDF dibuat saat pengguna menekan ekspor/cetak.

### Backend tahap lanjut
- Login pengguna.
- Sinkronisasi Google Drive.
- Berbagi tautan lihat/edit.
- Riwayat versi.
- Kolaborasi real-time.
- Mode offline dengan sinkronisasi.

## Tahap build

### Tahap 0 — Fondasi UI
- Layar awal CB Office.
- Shell aplikasi: title bar, quick access toolbar, ribbon, status bar, panel samping.
- Navigasi CB.Word dan CB.Excel.
- Tema terang/gelap, ribbon lipat, zoom.
- Shortcut dasar dan pencarian perintah.

Hasil: kerangka aplikasi terasa seperti Office terbaru, ringan di Chromebook 4.

### Tahap 1 — CB.Word inti
- Editor dokumen halaman A4/F4/Letter, portrait/landscape, margin.
- Format karakter dan paragraf.
- Style Heading 1-3, Title, Normal, Quote.
- Bullet/numbering.
- Tabel dan gambar proporsional tanpa stretch.
- Header/footer dan nomor halaman.
- Find/replace, word count.
- Buka/simpan .docx, ekspor PDF.
- Template surat, undangan, sertifikat, laporan.

Hasil: dokumen umum sekolah/kantor bisa dibuat, dibuka, disimpan, dicetak.

### Tahap 2 — CB.Excel inti
- Grid, name box, formula bar, tab sheet.
- Input teks/angka/tanggal, edit sel, seleksi range.
- Format sel, border, fill, alignment, merge, freeze panes.
- Rumus inti: SUM, AVERAGE, MIN, MAX, COUNT, IF, COUNTIF, SUMIF, VLOOKUP, INDEX/MATCH, XLOOKUP sederhana, TEXTJOIN, FILTER/SORT/UNIQUE sederhana.
- Sort/filter, data validation dropdown.
- Chart column/bar/line/pie/doughnut/scatter.
- Buka/simpan .xlsx/.csv, ekspor PDF.
- Template nilai, absensi, inventaris, anggaran.

Hasil: spreadsheet umum, formula, dan diagram bisa dipakai harian.

### Tahap 3 — Mail Merge
- Tab Mailings di CB.Word.
- Pilih sumber data CB.Excel/.xlsx/.csv.
- Sisipkan merge field.
- Preview per penerima.
- Filter/sort penerima.
- Aturan jika-maka sederhana, nomor urut, tanggal.
- Generate dokumen gabungan, dokumen terpisah, PDF gabungan/per penerima.
- Label dan amplop dasar.
- Data contoh surat undangan + daftar penerima.

Hasil: surat/sertifikat massal bisa dibuat dari data spreadsheet.

### Tahap 4 — Poles pemakaian harian
- Autosave dan pemulihan dokumen.
- Dokumen terakhir dan pencarian file.
- Spellcheck Indonesia dasar.
- Conditional formatting lengkap.
- Pivot sederhana.
- Komentar dokumen/sel.
- Print preview lebih rapi.
- Uji performa di Samsung Chromebook 4: buka aplikasi, ketik dokumen panjang, spreadsheet ribuan baris, chart, mail merge ratusan penerima.

### Tahap 5 — Produksi
- Login dan Google Drive.
- Berbagi file.
- Riwayat versi.
- Kolaborasi real-time.
- Mode offline/PWA penuh.
- APK pembungkus bila dibutuhkan.
- Proteksi dokumen/sheet.
- Script otomatisasi aman pengganti macro.

## Urutan pengerjaan yang disarankan

1. Fondasi UI CB Office.
2. CB.Word inti.
3. CB.Excel inti.
4. Mail merge.
5. Uji di Chromebook 4 dan perbaiki yang lambat/menyusahkan.
6. Fitur harian dan produksi.

Alasan: UI dan model file harus benar dulu. CB.Word dan CB.Excel berbagi shell, ribbon, file, autosave, dan ekspor PDF. Mail merge dikerjakan setelah keduanya stabil karena ia menghubungkan dokumen dan data.

## Batasan prototipe

- Tidak sama persis 100% dengan Microsoft Word/Excel.
- VBA macro, add-in Microsoft, Power Query, Power Pivot, SmartArt kompleks, equation tingkat lanjut, dan kolaborasi sekelas Microsoft 365 bukan target prototipe.
- File .docx/.xlsx kompleks bisa tampil tidak identik; targetnya file umum sekolah/kantor.
- Shortcut yang bentrok dengan browser/ChromeOS diberi alternatif menu/toolbar.

## Kriteria berhasil prototipe

- Terbuka cepat dan tidak terasa berat di Samsung Chromebook 4.
- Pengguna Word/Excel bisa langsung paham ribbon, shortcut, formula bar, dan alur file.
- CB.Word bisa membuat surat rapi, menyimpan .docx, ekspor PDF.
- CB.Excel bisa menghitung nilai dengan formula, membuat diagram, menyimpan .xlsx.
- Mail merge bisa membuat surat/sertifikat untuk banyak penerima dari data spreadsheet.
- Tidak ada gambar ter-stretch.
- Dokumen tidak hilang karena autosave.
