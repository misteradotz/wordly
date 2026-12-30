# Analisis Ribbon Microsoft Word untuk CB.Word

Tanggal: 30 Desember 2026  
Keputusan baru: CB.Word dan CB.Excel dibuat terpisah. Fokus pertama CB.Word.  
Target: ringan, mendukung Samsung Chromebook 4, UI/UX familiar seperti Word terbaru tetapi tidak menyusahkan pengguna. Nama, logo, ikon, dan detail visual dibuat sendiri.

## Struktur antarmuka Word asli

Word memakai susunan:

1. **Title bar** — nama dokumen, pencarian perintah, akun, minimize/maximize/close.
2. **Quick Access Toolbar** — Save, Undo, Redo, Print, perintah favorit.
3. **File/Backstage** — New, Open, Save, Save As, Print, Share, Export, Options.
4. **Ribbon tabs** — File, Home, Insert, Draw, Design, Layout, References, Mailings, Review, View, Help.
5. **Ribbon groups** — kelompok perintah di dalam tab, misalnya Clipboard, Font, Paragraph, Styles, Editing.
6. **Commands** — tombol, dropdown, galeri, checkbox, dan dialog launcher.
7. **Ruler** — margin, indent, tab stop.
8. **Document canvas** — halaman putih di latar abu-abu, bayangan halus, kursor dan seleksi jelas.
9. **Status bar** — halaman, kata, bahasa, proofing, tampilan, zoom.
10. **Contextual tabs** — tab tambahan muncul saat tabel, gambar, header/footer, atau objek dipilih.
11. **Mini toolbar dan klik kanan** — perintah format cepat dekat seleksi.
12. **Search/Tell Me** — cari perintah berdasarkan nama.
13. **KeyTips** — tekan Alt untuk melihat huruf shortcut ribbon.

Ribbon Word mengecil/mengompres susunan kontrol pada monitor kecil. Ini penting untuk Chromebook 11,6 inci: perintah utama tetap terlihat, perintah jarang masuk overflow/panel.

## Tab dan grup Word asli

### File
Bukan ribbon biasa; membuka Backstage.

- New
- Open
- Info
- Save
- Save As
- Print
- Share
- Export ke PDF/XPS
- Close
- Account
- Options

Prioritas CB.Word: New, Open .docx, Save, Save As, Print/PDF, Export, Recent, Template, Options sederhana.

### Home
Tab paling penting dan harus paling mirip secara fungsi/urutan.

**Clipboard**
- Paste dengan pilihan format
- Cut
- Copy
- Format Painter

**Font**
- Font family
- Font size
- Increase/Decrease font size
- Change case
- Clear formatting
- Bold, Italic, Underline
- Strikethrough, Subscript, Superscript
- Text effects
- Highlight color
- Font color

**Paragraph**
- Bullets
- Numbering
- Multilevel list
- Decrease/Increase indent
- Sort
- Show/Hide paragraph marks
- Align left/center/right/justify
- Line and paragraph spacing
- Shading
- Borders

**Styles**
- Normal
- No Spacing
- Heading 1, Heading 2, Heading 3
- Title, Subtitle
- Quote, Intense Quote
- List Paragraph
- Galeri style dengan pratinjau langsung
- Panel Styles

**Editing**
- Find
- Replace
- Select

**Voice**
- Dictate
- Transcribe pada versi tertentu

Prioritas CB.Word: semua Clipboard, Font, Paragraph, Styles inti, Editing. Voice tahap lanjut.

### Insert
**Pages**
- Cover Page
- Blank Page
- Page Break

**Tables**
- Insert Table grid
- Draw Table
- Convert Text to Table
- Excel Spreadsheet
- Quick Tables

**Illustrations**
- Pictures
- Shapes
- Icons
- 3D Models
- SmartArt
- Chart
- Screenshot

**Media/Add-ins**
- Online Video
- Add-ins

**Links**
- Link
- Bookmark
- Cross-reference

**Comments**
- New Comment

**Header & Footer**
- Header
- Footer
- Page Number

**Text**
- Text Box
- Quick Parts
- WordArt
- Drop Cap
- Signature Line
- Date & Time
- Object

**Symbols**
- Equation
- Symbol

Prioritas CB.Word: Page Break, Blank Page, Table, Picture, Shapes dasar, Chart sederhana, Link, Comment, Header, Footer, Page Number, Text Box, Date & Time, Symbol. SmartArt/3D/add-ins tahap lanjut.

### Draw
- Pens, pencil, highlighter
- Ink color/thickness
- Eraser
- Lasso select
- Ink to Shape
- Ink to Text
- Drawing canvas

Prioritas CB.Word: tahap lanjut; Chromebook tanpa stylus tidak membutuhkannya di versi pertama. Tab bisa disembunyikan agar ribbon tidak penuh.

### Design
**Document Formatting**
- Themes
- Style Sets
- Colors
- Fonts
- Paragraph Spacing
- Effects
- Set as Default

**Page Background**
- Watermark
- Page Color
- Page Borders

Prioritas CB.Word: Themes sederhana, Colors, Fonts, Paragraph Spacing, Watermark, Page Color, Page Borders.

### Layout
**Page Setup**
- Margins
- Orientation
- Size
- Columns
- Breaks
- Line Numbers
- Hyphenation

**Paragraph**
- Indent Left/Right
- Spacing Before/After

**Arrange**
- Position
- Wrap Text
- Bring Forward/Send Backward
- Selection Pane
- Align
- Group
- Rotate

Prioritas CB.Word: Margins, Orientation, Size A4/F4/Letter/Legal, Columns, Breaks, Indent, Spacing, Wrap Text, Align objek.

### References
**Table of Contents**
- Table of Contents
- Add Text
- Update Table

**Footnotes**
- Insert Footnote
- Insert Endnote
- Next Footnote
- Show Notes

**Research/Citations & Bibliography**
- Insert Citation
- Manage Sources
- Style
- Bibliography

**Captions**
- Insert Caption
- Insert Table of Figures
- Update Table
- Cross-reference

**Index**
- Mark Entry
- Insert Index
- Update Index

**Table of Authorities**
- Mark Citation
- Insert Table of Authorities

Prioritas CB.Word: TOC otomatis dari Heading, Footnote/Endnote, Caption, Cross-reference sederhana. Citation/bibliography/index tahap lanjut.

### Mailings
**Create**
- Envelopes
- Labels

**Start Mail Merge**
- Start Mail Merge
- Select Recipients
- Edit Recipient List

**Write & Insert Fields**
- Highlight Merge Fields
- Address Block
- Greeting Line
- Insert Merge Field
- Rules
- Match Fields
- Update Labels

**Preview Results**
- Preview Results
- Navigasi penerima
- Find Recipient
- Check for Errors

**Finish**
- Finish & Merge
- Edit Individual Documents
- Print Documents
- Send Email Messages

Prioritas CB.Word: Start, Select Recipients dari CSV/XLSX/data CB.Excel terpisah, Insert Merge Field, Preview, Rules jika-maka, Finish dokumen gabungan/terpisah/PDF, Labels/Envelopes dasar.

Catatan: Word for the web tidak menyediakan mail merge seperti desktop. CB.Word bisa unggul di Chromebook bila mail merge dibuat ringan dan jelas.

### Review
**Proofing**
- Spelling & Grammar/Editor
- Thesaurus
- Word Count

**Accessibility/Language**
- Check Accessibility
- Translate
- Language

**Comments**
- New Comment
- Delete
- Previous/Next
- Show Comments

**Tracking**
- Track Changes
- Display for Review
- Show Markup
- Reviewing Pane

**Changes**
- Accept
- Reject
- Previous/Next

**Compare**
- Compare
- Combine

**Protect**
- Block Authors
- Restrict Editing

Prioritas CB.Word: Spellcheck Indonesia, Word Count, Comments, Track Changes sederhana, Accept/Reject, Restrict Editing dasar. Compare/translate tahap lanjut.

### View
**Views**
- Read Mode
- Print Layout
- Web Layout
- Outline
- Draft

**Immersive/Page Movement**
- Immersive Reader
- Vertical/ Side to Side

**Show**
- Ruler
- Gridlines
- Navigation Pane

**Zoom**
- Zoom
- 100%
- One Page
- Multiple Pages
- Page Width

**Window**
- New Window
- Arrange All
- Split
- View Side by Side
- Switch Windows

**Macros/SharePoint**
- Macros
- Document properties

Prioritas CB.Word: Print Layout, Web Layout, Read Mode, Ruler, Navigation Pane, Zoom, Page Width, One Page. Macro tidak dibuat sebagai VBA; diganti script aman tahap lanjut.

### Help
- Help
- Contact Support
- Feedback
- Training

Prioritas CB.Word: Bantuan bahasa Indonesia, shortcut, laporan masalah.

## Tab kontekstual

- **Table Design**: style tabel, shading, borders, header row, banded rows.
- **Table Layout**: select, delete, insert rows/columns, merge/split cells, cell size, alignment, text direction, repeat header.
- **Picture Format**: remove background, corrections, color, artistic effects, compress, change picture, picture styles, border, effects, crop, size, position, wrap.
- **Shape Format**: shape styles, fill, outline, effects, text direction, align, group, rotate.
- **Header & Footer**: position, different first page, odd/even pages, show document text, go to header/footer, close.
- **Chart Design/Format**: chart type, data, layout, style, colors.

Prioritas CB.Word: Table Design/Layout dan Picture Format dasar harus ada, karena pengguna Word mengharapkan tab berubah saat objek dipilih.

## Pola UX yang harus ditiru secara fungsi

- Urutan tab familiar: File, Home, Insert, Design, Layout, References, Mailings, Review, View.
- Home menjadi tab awal.
- Grup mempunyai label kecil di bawah dan pemisah vertikal.
- Tombol besar untuk perintah penting, tombol kecil bertumpuk untuk perintah pendukung.
- Galeri Styles dan Table memakai pratinjau visual.
- Dropdown tidak membuka halaman baru; memakai menu/panel kecil.
- Dialog launcher membuka pengaturan lengkap.
- Ribbon bisa Classic, Single Line, Tabs Only.
- Search perintah di title bar.
- Quick Access Toolbar bisa disesuaikan.
- Status bar menampilkan halaman, kata, bahasa, zoom.
- Klik kanan dan mini toolbar dekat seleksi.
- Shortcut Ctrl dan Alt+huruf konsisten.
- Autosave dan indikator tersimpan jelas.
- Dokumen tidak hilang saat tab tertutup.

## Penyesuaian Chromebook 11,6 inci

- Mode bawaan **Single Line Ribbon ringkas** atau Classic Ribbon yang terkompres rapi.
- Tinggi ribbon tidak memakan terlalu banyak halaman.
- Grup jarang dipakai masuk tombol overflow `...`, bukan membuat ribbon melebar keluar layar.
- Ikon vektor ringan buatan sendiri, bukan gambar besar.
- Tidak memakai library UI berat.
- Modul References/Mailings/Review dimuat saat tab dibuka.
- Canvas halaman memakai satu permukaan editor, bukan banyak elemen berat.
- Gambar dikompresi dan tidak pernah di-stretch.
- Dokumen panjang memakai virtualisasi halaman pada tahap lanjut.

## Urutan build CB.Word terpisah

1. Shell Word: title bar, Quick Access, File Backstage, ribbon tabs/groups, ruler, canvas, status bar.
2. Home lengkap: Clipboard, Font, Paragraph, Styles, Editing.
3. File: New, Open/Save .docx, Recent, Print/PDF, autosave.
4. Insert inti: page break, table, picture, shapes, link, header/footer/page number, text box, symbol.
5. Design + Layout: theme, watermark, page color/border, margins, orientation, size, columns, breaks, spacing.
6. References inti: TOC, footnote/endnote, caption.
7. Mailings: recipients CSV/XLSX, merge fields, preview, rules, finish, labels/envelopes.
8. Review: spellcheck Indonesia, word count, comments, track changes sederhana.
9. View: read/print/web layout, ruler, navigation pane, zoom.
10. Tab kontekstual tabel/gambar/header-footer.
11. Uji performa dan kegunaan di Samsung Chromebook 4.

## Sumber

- Microsoft Support, Word for new users: https://support.microsoft.com/en-gb/word/word-for-new-users
- Microsoft Support, Keyboard shortcuts in Word: https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word
- Microsoft Support, Get to know Word for the web: https://support.microsoft.com/en-us/word/training/get-to-know-word-for-the-web
- Microsoft Support, Design and edit in Word: https://support.microsoft.com/en-au/word/training/design-and-edit-in-word
