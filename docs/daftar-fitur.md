# Daftar Fitur Aplikasi Office Web untuk Chromebook

Tanggal: 30 Desember 2026  
Target perangkat: Samsung Chromebook 4  
Konsep: satu aplikasi Office ringan untuk Chromebook dengan dua modul bernama **CB.Word** dan **CB.Excel** (CB = Chromebook), UI/UX familiar seperti Microsoft Word dan Excel, tetapi logo, ikon, dan detail visual dibuat sendiri. Fokus fungsi inti yang paling sering dipakai, ringan, kompatibel file umum .docx dan .xlsx, termasuk mail merge. Format awal web/PWA yang bisa dipasang di ChromeOS; APK pembungkus menyusul bila dibutuhkan.

## Prinsip produk

- Ringan untuk Samsung Chromebook 4: jalan di browser, hemat RAM, tidak perlu install aplikasi berat.
- Familiar untuk pengguna Word/Excel: ribbon, tab menu, shortcut, formula bar, status bar, klik kanan, drag seleksi, zoom, print preview.
- Kompatibel file umum: buka/simpan .docx, .xlsx, .csv, ekspor PDF.
- Autosave dan pemulihan dokumen agar kerja tidak hilang.
- Bahasa Indonesia sebagai bahasa utama antarmuka, istilah teknis dijelaskan sederhana.
- Tidak meniru merek, logo, ikon, atau aset Microsoft; fungsi dan alur kerja dibuat setara untuk kebutuhan umum.

## A. Aplikasi Dokumen — setara fungsi inti Word

### 1. File dan dokumen
- Dokumen baru, buka file, simpan, simpan sebagai, duplikat, ganti nama.
- Buka/simpan .docx.
- Ekspor PDF.
- Autosave lokal dan/atau cloud.
- Riwayat versi sederhana.
- Template: surat resmi, undangan, sertifikat, laporan, proposal, CV, label, amplop.
- Dokumen terakhir dibuka.

### 2. Editing teks
- Ketik, hapus, seleksi, copy, cut, paste, paste khusus teks.
- Undo/redo.
- Find and replace.
- Select all.
- Drag and drop teks.
- Shortcut umum: Ctrl+B/I/U, Ctrl+S, Ctrl+Z/Y, Ctrl+C/V/X, Ctrl+F/H, Ctrl+A.

### 3. Format karakter
- Font, ukuran font, bold, italic, underline, strikethrough.
- Warna teks, highlight.
- Superscript/subscript.
- Kapitalisasi: UPPERCASE, lowercase, Capitalize Each Word, Sentence case.
- Clear formatting.
- Format painter.

### 4. Format paragraf
- Rata kiri, tengah, kanan, justify.
- Indentasi, first line indent, hanging indent.
- Spasi baris dan spasi antarparagraf.
- Bullet dan numbering bertingkat.
- Border dan shading paragraf.
- Tab stops sederhana.

### 5. Style dan struktur
- Style: Normal, Heading 1-3, Title, Subtitle, Quote, Caption.
- Ubah style global.
- Navigation pane berdasarkan heading.
- Table of contents otomatis dari heading.
- Outline view sederhana.

### 6. Halaman dan layout
- Ukuran kertas A4, F4, Letter, Legal, custom.
- Orientasi portrait/landscape.
- Margin.
- Header dan footer.
- Nomor halaman.
- Page break, section break sederhana.
- Kolom koran sederhana.
- Watermark teks/gambar.
- Background halaman.

### 7. Insert
- Tabel: tambah/hapus baris-kolom, merge/split cell, border, shading, rata teks dalam sel, header row.
- Gambar: upload, resize proporsional tanpa stretch, crop, alignment, text wrapping sederhana, caption.
- Shape dasar: kotak, lingkaran, garis, panah, callout.
- Text box.
- Hyperlink dan bookmark.
- Footnote/endnote sederhana.
- Equation dasar.
- Simbol dan karakter khusus.
- Tanggal/waktu otomatis.
- Tanda tangan gambar.

### 8. Review
- Spellcheck Bahasa Indonesia dan Inggris dasar.
- Word count: kata, karakter, paragraf, halaman.
- Komentar.
- Track changes sederhana.
- Compare dokumen sederhana tahap lanjut.

### 9. View dan cetak
- Print layout, web layout, reading mode.
- Zoom.
- Ruler.
- Gridlines.
- Print preview.
- Cetak rentang halaman, orientasi, skala fit to page.

### 10. Mail Merge
- Dokumen utama: surat, sertifikat, label, amplop, undangan, kartu.
- Sumber data: spreadsheet internal, .xlsx, .csv.
- Pilih sheet dan baris header.
- Sisipkan merge field, misalnya {{Nama}}, {{Kelas}}, {{Alamat}}, {{Nilai}}.
- Preview hasil per penerima, navigasi record.
- Filter dan sort penerima.
- Aturan sederhana: jika-maka, sapaan otomatis, nomor urut, tanggal.
- Generate dokumen gabungan.
- Generate dokumen terpisah per penerima.
- Generate PDF gabungan atau PDF per penerima.
- Label dan amplop dengan ukuran kertas/label umum.
- Cek field kosong sebelum generate.

## B. Aplikasi Spreadsheet — setara fungsi inti Excel

### 1. File dan workbook
- Workbook baru, buka, simpan, simpan sebagai, duplikat.
- Buka/simpan .xlsx dan .csv.
- Ekspor PDF.
- Autosave.
- Template: nilai murid, absensi, inventaris, anggaran, jadwal, rekap pembayaran.

### 2. Grid dan sheet
- Sel, baris, kolom, name box, formula bar.
- Multi-sheet: tambah, hapus, rename, duplikat, pindah, warna tab.
- Freeze panes.
- Split view sederhana.
- Resize baris/kolom, auto fit.
- Hide/unhide baris, kolom, sheet.
- Gridlines, heading baris/kolom.
- Zoom.

### 3. Input dan editing
- Ketik teks, angka, tanggal, waktu, persen, mata uang.
- Edit sel dengan F2 atau double click.
- Copy/cut/paste, paste values, paste format.
- Fill handle, autofill angka/tanggal/hari/bulan.
- Find and replace.
- Go to cell/range.
- Undo/redo.
- Shortcut umum Excel.

### 4. Format sel
- Font, ukuran, bold/italic/underline, warna teks, fill.
- Border.
- Alignment horizontal/vertikal, wrap text, shrink to fit, merge cells.
- Format angka: umum, angka desimal, mata uang Rupiah, persen, tanggal, waktu, teks.
- Conditional formatting dasar: warna berdasarkan nilai, data bar, color scale, ikon sederhana.
- Format painter.
- Clear format/content.

### 5. Rumus dan fungsi
- Operator +, -, *, /, ^, %, perbandingan, gabung teks &.
- Referensi relatif, absolut $, antar-sheet.
- Fungsi inti: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, COUNTIF, SUMIF, AVERAGEIF, IF, IFS, AND, OR, NOT, IFERROR.
- Teks: LEFT, RIGHT, MID, LEN, UPPER, LOWER, PROPER, TRIM, CONCAT/TEXTJOIN, TEXT.
- Tanggal: TODAY, NOW, DATE, DAY, MONTH, YEAR, DATEDIF sederhana.
- Lookup: VLOOKUP, HLOOKUP, INDEX, MATCH, XLOOKUP sederhana.
- Statistik dasar: MEDIAN, MODE, STDEV, RANK.
- Formula auditing dasar: trace precedents sederhana, error checking.
- Named ranges.

### 6. Data
- Sort A-Z/Z-A dan multi-kolom.
- Filter dan filter teks/angka/tanggal.
- Data validation: dropdown list, angka, tanggal, teks.
- Remove duplicates.
- Text to columns sederhana.
- Flash fill sederhana tahap lanjut.
- Subtotal.
- Pivot table sederhana: baris, kolom, nilai SUM/COUNT/AVERAGE, filter.
- Slicer sederhana tahap lanjut.

### 7. Chart dan visual
- Column, bar, line, pie, doughnut, scatter sederhana.
- Judul chart, label data, legend, axis title.
- Ubah warna seri.
- Sparkline sederhana.
- Gambar dan shape dasar.
- Smart diagram sederhana tahap lanjut.

### 8. Review dan proteksi
- Komentar/catatan sel.
- Proteksi sheet dan range sederhana.
- Password buka file tahap lanjut.
- Track changes sederhana tahap lanjut.

### 9. View dan cetak
- Normal view, page layout, page break preview sederhana.
- Print area, print titles, header/footer.
- Orientasi, ukuran kertas, margin, fit to page.
- Print preview.

## C. UI/UX bersama

- Layar awal: dokumen terakhir, template, buat dokumen, buat spreadsheet.
- Ribbon dengan tab File, Home, Insert, Layout/Formulas, Data, Review, View, Mailings untuk dokumen.
- Quick access toolbar: save, undo, redo, print.
- Status bar: halaman/kata untuk dokumen; jumlah/rata-rata/count seleksi untuk spreadsheet.
- Menu klik kanan kontekstual.
- Dialog dan panel samping untuk format, style, mail merge, chart, filter.
- Tema terang/gelap.
- Mode hemat layar untuk Chromebook 11,6 inci: ribbon bisa dilipat, toolbar ringkas.
- Keyboard shortcut mirip Office, termasuk pintasan dokumen dan spreadsheet di bawah.
- Drag and drop file untuk membuka dokumen.

### Shortcut dokumen
- File: Ctrl+N dokumen baru, Ctrl+O buka, Ctrl+S simpan, Ctrl+Shift+S simpan sebagai, Ctrl+P cetak.
- Editing: Ctrl+Z undo, Ctrl+Y redo, Ctrl+X cut, Ctrl+C copy, Ctrl+V paste, Ctrl+Shift+V paste khusus, Ctrl+A pilih semua.
- Format: Ctrl+B bold, Ctrl+I italic, Ctrl+U underline, Ctrl+Shift+> perbesar font, Ctrl+Shift+< perkecil font, Ctrl+Space hapus format karakter.
- Paragraf: Ctrl+L rata kiri, Ctrl+E tengah, Ctrl+R rata kanan, Ctrl+J justify, Ctrl+M indent, Ctrl+Shift+M outdent, Ctrl+1 spasi tunggal, Ctrl+2 spasi ganda, Ctrl+5 spasi 1,5.
- Navigasi: Ctrl+Home awal dokumen, Ctrl+End akhir dokumen, Ctrl+panah pindah kata, Ctrl+Shift+panah seleksi kata, Ctrl+F cari, Ctrl+H cari-ganti, Ctrl+G go to.
- Style: Ctrl+Alt+1 Heading 1, Ctrl+Alt+2 Heading 2, Ctrl+Alt+3 Heading 3, Ctrl+Shift+N Normal.
- Insert: Ctrl+K hyperlink, Ctrl+Enter page break.
- Review: F7 spellcheck, Shift+F7 thesaurus bila tersedia.

### Shortcut spreadsheet
- File: Ctrl+N workbook baru, Ctrl+O buka, Ctrl+S simpan, Ctrl+Shift+S simpan sebagai, Ctrl+P cetak.
- Editing: Ctrl+Z undo, Ctrl+Y redo, Ctrl+X cut, Ctrl+C copy, Ctrl+V paste, Ctrl+Alt+V paste special, Ctrl+A pilih semua, F2 edit sel, Delete hapus isi, Esc batal edit.
- Navigasi: panah pindah sel, Tab kanan, Shift+Tab kiri, Enter bawah, Shift+Enter atas, Ctrl+panah ke tepi data, Ctrl+Home ke A1, Ctrl+End ke sel terakhir, Ctrl+PageUp/PageDown pindah sheet, Ctrl+F cari, Ctrl+H cari-ganti, Ctrl+G go to.
- Seleksi: Shift+panah perluas seleksi, Ctrl+Shift+panah seleksi sampai tepi data, Ctrl+Space pilih kolom, Shift+Space pilih baris.
- Format: Ctrl+B bold, Ctrl+I italic, Ctrl+U underline, Ctrl+1 format cells, Ctrl+Shift+1 angka, Ctrl+Shift+4 mata uang, Ctrl+Shift+5 persen, Ctrl+Shift+3 tanggal.
- Rumus/data: Alt+= AutoSum, Ctrl+Shift+L filter, Ctrl+T buat tabel, F4 referensi absolut saat edit rumus, Ctrl+` tampilkan rumus, Shift+F3 insert function.
- Baris/kolom/sheet: Ctrl+Shift++ insert, Ctrl+- delete, Ctrl+9 sembunyikan baris, Ctrl+0 sembunyikan kolom, Shift+F11 sheet baru.
- Isi cepat: Ctrl+D fill down, Ctrl+R fill right, Ctrl+Enter isi seleksi dengan nilai sama, Ctrl+; tanggal hari ini, Ctrl+Shift+; waktu sekarang.

Catatan Chromebook: beberapa shortcut browser/ChromeOS dapat mengambil alih kombinasi tertentu, misalnya Ctrl+N, Ctrl+T, Ctrl+W, dan Ctrl+Shift+T. Aplikasi akan memprioritaskan shortcut editing yang aman di browser dan menyediakan alternatif menu/toolbar untuk shortcut yang bentrok.
- Notifikasi autosave dan status file.

## D. Penyimpanan dan kolaborasi

### Prototipe
- Simpan di browser/local storage atau database aplikasi.
- Unduh/unggah file .docx, .xlsx, .csv, PDF.
- Data contoh untuk mencoba mail merge.

### Tahap produksi
- Login pengguna.
- Simpan ke Google Drive.
- Berbagi tautan lihat/edit.
- Komentar dan mention.
- Riwayat versi.
- Kolaborasi real-time.
- Mode offline dengan sinkronisasi saat online.

## E. Batasan yang jujur

Tidak dijanjikan sama persis 100% dengan Microsoft Word/Excel. Fitur berikut berat, khusus Microsoft, atau tahap lanjut:

- Macro VBA dan add-in Microsoft.
- Power Query, Power Pivot, Power BI integration.
- SmartArt kompleks dan equation tingkat lanjut.
- Pivot table sangat kompleks, slicer/timeline lengkap.
- Track changes dan compare sekelas Word penuh.
- Kolaborasi real-time sekelas Microsoft 365.
- Jaminan semua file .docx/.xlsx kompleks tampil identik seperti di Microsoft Office.
- Font proprietary Microsoft; diganti font bebas yang mirip metriknya bila tersedia.

## F. Tahapan pembangunan

### Tahap 1 — Prototipe inti
- Layar awal office.
- Dokumen: editor, ribbon, format dasar, tabel, gambar, header/footer, page setup, buka/simpan .docx, ekspor PDF.
- Spreadsheet: grid, formula bar, rumus inti, format sel, multi-sheet, sort/filter, chart dasar, buka/simpan .xlsx/.csv, ekspor PDF.
- Mail merge: sumber data spreadsheet/CSV, sisip field, preview, generate dokumen/PDF.
- Data contoh surat + daftar penerima.

### Tahap 2 — Dipakai harian
- Template Indonesia.
- Autosave dan pemulihan.
- Drive integration.
- Spellcheck Indonesia lebih baik.
- Pivot sederhana, conditional formatting lengkap, data validation lengkap.
- Label/amplop mail merge.

### Tahap 3 — Produksi
- Login, berbagi, komentar, riwayat versi.
- Kolaborasi real-time.
- Mode offline.
- Proteksi dokumen/sheet.
- Script otomatisasi aman pengganti macro.

## G. Keputusan yang perlu dipilih sebelum prototipe

- Nama aplikasi, misalnya SOBAT Office.
- Prioritas pertama: dokumen, spreadsheet, atau dua-duanya seimbang.
- Mail merge masuk prototipe pertama atau tahap kedua.
- Simpan file cukup unduh/unggah, atau langsung Google Drive.
- Bahasa antarmuka Indonesia penuh atau campuran istilah Office Inggris.

## H. Catatan riset fitur Word dan Excel

Riset awal 30 Desember 2026 dari dokumentasi Microsoft Support dan Microsoft Learn.

### Temuan Word
- Ribbon Word mempunyai tab Home, Insert, Design, Layout, References, Mailings, Review, View; akses keyboard ribbon memakai Alt lalu huruf tab, misalnya Alt+H Home, Alt+N Insert, Alt+M Mailings, Alt+R Review.
- Fitur format inti Word meliputi styles, templates, columns, text editing/formatting, lists, header/footer, shapes/text boxes, symbols/equations, tables, footnotes/endnotes, table of contents.
- Review meliputi track changes, komentar, spellcheck, compare/merge revisions di desktop.
- Mailings meliputi mail merge, envelopes, labels, directory; shortcut mail merge antara lain Alt+Shift+K preview, Alt+Shift+N merge document, Alt+Shift+M print merged, Alt+Shift+E edit data, Alt+Shift+F insert merge field.
- Perbandingan resmi Microsoft: Word for the web tidak mempunyai mail merge dan envelopes/labels seperti desktop, dan compare/merge revisions juga desktop. Artinya aplikasi kita bisa memberi nilai tambah di Chromebook bila mail merge web dibuat baik.

### Temuan Excel
- Ribbon Excel mempunyai tab File, Home, Insert, Page Layout, Formulas, Data, Review, View; Insert berisi PivotTables, charts, add-ins, sparklines, pictures, shapes, headers, text boxes.
- Shortcut ribbon Excel memakai Alt lalu huruf tab, misalnya Alt+H Home, Alt+N Insert, Alt+M Formulas, Alt+A Data, Alt+R Review.
- Fitur data Excel meliputi formula, AutoSum, sort/filter, table, Quick Analysis, conditional formatting, data validation, PivotTable, chart, sparklines, comments/notes, protection.
- Fungsi modern yang perlu dipertimbangkan: FILTER, SORT, UNIQUE, SEQUENCE, XLOOKUP, TEXTJOIN, IFS, dynamic arrays dan spill range.
- Fitur berat/khusus desktop atau Microsoft 365: Power Query, Power Pivot, data model, VBA macro, add-ins, external data connections, stock/geography data types, Copilot.

### Implikasi untuk prototipe
- Prioritas prototipe tetap fitur inti yang paling sering dipakai, bukan mengejar seluruh fitur desktop.
- Mail merge layak masuk prototipe karena menjadi pembeda di Chromebook dan kebutuhan sekolah/kantor Indonesia.
- Formula Excel perlu mencakup fungsi klasik dan sebagian fungsi modern yang sering dipakai: FILTER, SORT, UNIQUE, XLOOKUP.
- Chart/diagram masuk prototipe: column, bar, line, pie, doughnut, scatter.
- Shortcut ribbon Alt+huruf dan shortcut editing utama masuk daftar, dengan penyesuaian bentrok browser/ChromeOS.

### Sumber riset
- Microsoft Support, Keyboard shortcuts in Word: https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word
- Microsoft Support, Word Features Comparison: Word for the web vs Desktop: https://support.microsoft.com/en-au/word/word-features-comparison-word-for-the-web-vs-desktop
- Microsoft Support, Keyboard shortcuts in Excel: https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel
- Microsoft Learn, Office applications service description: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-applications-service-description/office-applications-service-description?redirectedfrom=MSDN
