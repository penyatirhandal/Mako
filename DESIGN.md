# DESIGN SYSTEM
# Mabu - management business

**Versi:** 3.0  
**Design Direction:** Glassmorphism dengan palet warna dinamis  
**Platform:** Android-first, browser, dan Linux  
**Layout:** Responsive Mobile Dashboard

---

## 1. Design Philosophy

Mabu harus terasa seperti panel kaca modern yang tenang dan mudah dipindai: latar gradien lembut, permukaan translusen dengan blur, sudut membulat, dan bayangan berwarna lembut. Fokus utama tetap kejelasan data bisnis, bukan dekorasi.

Prinsip:

- Panel kaca (`rgba(255, 255, 255, ...)` + `backdrop-filter: blur(...)`) untuk kartu, sidebar, topbar, modal, dan toast.
- Latar gradien lembut dengan tiga glow radial yang mengikuti warna palet aktif.
- Border tipis 1px putih transparan; tidak ada border hitam tebal atau hard shadow.
- Sudut membulat: `12px` untuk kontrol kecil, `18px` untuk kartu, `24–28px` untuk panel besar.
- Tipografi Inter dengan judul non-uppercase, tebal sedang, dan tracking rapat.
- Kontras teks minimal WCAG AA di atas semua permukaan kaca.
- Warna palet mengubah aksen, latar, glow, dan teks; struktur serta komponen tidak berubah.

Hindari:

- Border hitam tebal, sudut tajam, atau hard shadow ala Neo-Brutalism.
- Tema Minimalism atau pergantian tema selain Glassmorphism.
- Gradient pada teks yang mengganggu keterbacaan.
- Warna yang tidak mengikuti token palet.
- Emoji sebagai pengganti ikon.
- Ukuran font yang tidak konsisten.
- Kartu dekoratif tanpa informasi atau aksi.

## 2. Visual Identity

### Palet Warna Glassmorphism

Pilihan palet aktif disimpan di perangkat dan diterapkan lewat variabel CSS `--palette-*` pada `<html>`.

| Palet | ID | Primer | Sekunder | Latar | Tema gelap teks |
| --- | --- | --- | --- | --- | --- |
| **Indigo** (default) | `indigo` | `#6366F1` | `#8B5CF6` | `#EEF2FF` | `#1E1B4B` |
| **Zamrud** | `emerald` | `#10B981` | `#14B8A6` | `#ECFDF5` | `#10352B` |
| **Mawar** | `rose` | `#EC4899` | `#C026D3` | `#FFF1F2` | `#3B0A24` |
| **Mentari** | `amber` | `#F59E0B` | `#FB923C` | `#FFFBEB` | `#3B2606` |
| **Samudra** | `ocean` | `#0EA5E9` | `#06B6D4` | `#F0F9FF` | `#0C2D48` |

Token palet di `src/core/theme.ts` dan `src/styles/themes/glassmorphism.css`:

- `--palette-primary`, `--palette-primary-dark`, `--palette-primary-deep`, `--palette-primary-rgb`
- `--palette-secondary`, `--palette-secondary-dark`, `--palette-secondary-rgb`
- `--palette-ink`, `--palette-text-secondary`, `--palette-text-tertiary`
- `--palette-bg`, `--palette-bg-1`, `--palette-bg-2`, `--palette-bg-3`
- `--palette-glow-1-rgb`, `--palette-glow-2-rgb`, `--palette-glow-3-rgb`
- `--palette-shadow-rgb`

### Color Tokens Semantik

| Token | Warna | Penggunaan |
| --- | --- | --- |
| Primary | Mengikuti palet | Aksi utama, fokus, tautan |
| Success | `#047857` di atas tint hijau | Profit, sukses, badge aktif |
| Warning | `#B45309` di atas tint amber | Peringatan, status pending |
| Danger | `#DC2626` di atas tint merah | Kerugian, destruktif, error |
| Info | `#0284C7` di atas tint biru | Informasi, status diproses |
| Surface | Putih transparan | Kartu dan panel kaca |
| Surface muted | Putih lebih transparan | Area sekunder di dalam kartu |
| Text secondary | Turunan `ink` | Deskripsi dan caption |
| Text tertiary | Turunan `ink` | Metadata dan placeholder |

Warna tidak boleh menjadi satu-satunya cara menyampaikan status. Tambahkan label, ikon, atau teks.

### Platform Identity

- Shopee: aksen oranye `#EE4D2D`.
- TikTok Shop: aksen gelap `#0A0A0A`.
- Platform lain: aksen primer palet aktif.
- Warna platform hanya menjadi penanda toko atau platform.

### Palette System

Tampilan selalu memakai Glassmorphism:

- `<html data-theme="glassmorphism" data-palette="<id>">`.
- Preferensi palet disimpan di `localStorage` dengan kunci `mabu.palette`.
- Palet default: `indigo`.
- Perubahan palet memancarkan event `mabu:palettechange` dan disinkronkan antar-tab lewat event `storage`.
- `meta[name="theme-color"]` mengikuti warna latar palet aktif.
- Palet tidak memengaruhi data, rute, fungsi halaman, atau isi backup.

Kontrol palet:

- Tombol **Ganti warna palet** di topbar (ikon palet + nama palet aktif di desktop; ikon saja di mobile dengan `aria-label` yang menyebut palet aktif) memutar urutan Indigo → Zamrud → Mawar → Mentari → Samudra → Indigo.
- Kartu **Warna palet** di Pengaturan menampilkan lima opsi dengan pratinjau swatch mini, status aktif, dan `aria-pressed`; memilih opsi langsung menerapkan palet dan menampilkan toast konfirmasi.

Token dasar dan override berada di `src/styles/main.css` dan `src/styles/themes/glassmorphism.css`; logika palet berada di `src/core/theme.ts` dan diinisialisasi di `src/themeBoot.ts` serta `src/main.ts`.

## 3. Typography

Font: Inter (400, 500, 600, 700, 800, 900) dengan system UI fallback.

| Element | Size | Weight | Catatan |
| --- | ---: | ---: | --- |
| Page title | clamp(26–40px) | 800 | Non-uppercase, tracking rapat |
| Section title | 18px | 700 | Non-uppercase |
| Card title | 14px | 700 | Non-uppercase |
| Form/field label | 11–12px | 600 | Non-uppercase |
| Body | 14px | 400–500 | Line-height 1.55 |
| Caption | 12px | 500 | |
| KPI value | 22–30px | 700 | Tracking -0.03em |
| Button | 13px | 600 | Non-uppercase |

Gunakan line-height yang nyaman dan jangan terlalu banyak variasi ukuran font dalam satu layar.

## 4. Layout System

### Desktop / Tablet

- Sidebar kiri kaca (`backdrop-filter: blur(24px) saturate(160%)`) dengan lebar 260px, item aktif memakai gradien primer–sekunder palet.
- Konten utama di atas latar gradien tiga warna dengan glow radial.
- Topbar sticky kaca untuk konteks halaman, pencarian, tombol ganti warna palet, dan badge status lokal.
- Konten memakai grid responsif; kartu kaca dengan radius 18px dan bayangan lembut berwarna.

### Mobile

- Header ringkas dengan brand mark Mabu.
- Bottom navigation kaca dengan lima menu utama; item aktif memakai gradien primer–sekunder.
- Konten satu kolom; tombol utama mudah dijangkau ibu jari.
- Tabel berubah menjadi kartu kaca; form memakai lebar penuh dan aksi form menempel nyaman.

### Spacing

Gunakan kelipatan 4px.

- 4px: micro spacing.
- 8px: compact.
- 12px: small.
- 16px: standard.
- 24px: section.
- 32px: large.
- 40px: page separation.

### Radius

- Kontrol kecil dan input: `12px` (`--radius-sm`).
- Kartu dan panel: `18px` (`--radius`).
- Panel besar/modal: `24px` (`--radius-lg`).
- Panel hero: `28px` (`--radius-xl`).
- Badge dan pill: `999px`.
- Checkmark pilihan palet: lingkaran.

### Shadows

Bayangan lembut berwarna dengan opacity rendah:

- Small: `0 2px 8px rgba(shadow, 0.06)`.
- Medium: `0 4px 12px rgba(shadow, 0.08)`.
- Large: `0 10px 28px rgba(shadow, 0.13)`.
- Modal: `0 24px 64px rgba(shadow, 0.18)`.
- Aksen primer: `0 8px 24px rgba(primary, 0.28)`.

Hover mengangkat elemen sedikit (`translateY(-2px)`) dengan bayangan lebih lembut; active tidak memakai efek hard press.

## 5. Navigation

Menu utama sidebar:

1. Dashboard
2. Toko
3. Pesanan
4. Produk
5. Keuangan
6. Laporan
7. Kesehatan
8. Pengaturan

Submenu Keuangan:

- Ringkasan
- Kas & rekening
- Operasional
- Refund
- Settlement

Navigasi mobile:

1. Dashboard
2. Pesanan
3. Produk
4. Keuangan
5. Lainnya

Halaman **Lainnya** memuat tautan ke Toko & profil, Pesanan, Import pesanan, Template import, Produk & HPP, Laporan, Kesehatan data, Pengaturan & backup, serta pintasan keuangan (kas & rekening, biaya operasional, refund, settlement, import settlement).

Tidak ada menu Produksi, Material, Biaya marketplace, atau Iklan.

## 6. Page Design

### 6.1 Dashboard

Susunan:

1. Header dengan judul dan filter periode.
2. Filter toko.
3. KPI omzet, penjualan bersih, laba operasional, dan jumlah pesanan.
4. Kartu kas & pencairan serta kesehatan data.
5. Grafik omzet/penjualan bersih dan grafik laba operasional.
6. Ringkasan biaya (refund, HPP, biaya operasional, settlement diterima).
7. Performa toko.
8. Transaksi terbaru.

KPI harus memiliki label, nilai, periode, dan perbandingan bila tersedia. Jangan menggunakan angka contoh seolah-olah data asli.

### 6.2 Store List

Tampilkan daftar toko dalam bentuk kartu atau list.

Setiap item:

- Ikon platform.
- Nama toko.
- Platform.
- Status aktif/arsip.
- Ringkasan performa bila diperlukan.
- Tombol detail.

### 6.3 Store Profile

Halaman detail toko memiliki tab:

- Ringkasan.
- Profil toko.
- Pesanan.
- Keuangan.

Profil toko berisi:

**Informasi toko**
- Nama toko.
- Platform.
- Email.
- Nomor HP.

**Informasi pemilik**
- Nama KTP.
- Nomor rekening.

**Informasi akses marketplace**
- Kata sandi.

Aturan UI:

- Field opsional boleh kosong.
- Kata sandi disamarkan secara default.
- Gunakan tombol tampilkan/sembunyikan.
- Jangan tampilkan kata sandi pada list toko.
- Beri peringatan sebelum menampilkan data sensitif.
- Sediakan tombol salin dengan feedback.
- Jangan menyimpan informasi sensitif ke URL atau log.

### 6.4 Order Management

Bagian atas:

- Judul.
- Filter toko.
- Filter status.
- Filter tanggal.
- Pencarian nomor pesanan.
- Tombol tambah pesanan.
- Tombol import.

Tabel desktop:

- Nomor pesanan.
- Toko.
- Tanggal.
- Total.
- Status.
- Aksi.

Mobile: kartu pesanan dengan nomor pesanan jelas, total, dan status yang mudah dipindai.

Detail pesanan menampilkan item, diskon, ongkir, refund, HPP snapshot, laba estimasi, dan tautan terkait. Tidak ada tahap produksi atau biaya marketplace.

### 6.5 Product Management

Tampilkan:

- Nama produk.
- SKU.
- Harga jual.
- HPP aktif.
- Margin.
- Status.

Detail produk:

- Informasi utama.
- Varian.
- Riwayat HPP.
- Riwayat harga jual.

HPP diisi manual; tidak ada BOM atau material.

### 6.6 Financial Pages

Gunakan pemisahan visual yang jelas untuk:

- Pendapatan.
- Diskon.
- HPP.
- Biaya operasional.
- Refund.
- Pencairan.
- Keuntungan.
- Saldo kas.

Nilai negatif harus mudah dikenali. Jangan menyatukan seluruh transaksi keuangan menjadi satu angka tanpa rincian.

### 6.7 Reports

- Tab ringkasan keuangan dan laba produk.
- Filter tanggal.
- Filter toko.
- Ringkasan metrik.
- Tabel rincian.
- Grafik bila relevan.
- Ekspor CSV/XLSX/PDF.

Sediakan empty state jika tidak ada data.

### 6.8 Import & Template Import

- Wizard import pesanan dan settlement dengan langkah pilih file/toko, petakan kolom, pratinjau, dan hasil.
- Tabel pratinjau memisahkan baris siap, duplikat, dan bermasalah.
- Template import menampilkan daftar pemetaan tersimpan per marketplace dan jenis import (`Pesanan`/`Settlement`).

## 7. Components

Komponen dasar:

- Button.
- IconButton.
- Input.
- Select.
- DatePicker.
- Modal.
- Drawer.
- Dropdown.
- Tabs.
- Badge.
- KPI Card.
- Data Table.
- Pagination.
- Search.
- Filter Bar.
- Toast.
- Confirm Dialog.
- Empty State.
- Error State.
- Loading Skeleton.
- Chart Container.
- Palette Picker (kartu pratinjau swatch dengan status aktif) dan tombol siklus **Ganti warna palet** di topbar.

Semua komponen harus reusable, konsisten dengan tema Glassmorphism, dan mengikuti token palet.

## 8. Interaction Design

### Button

- Primary untuk tindakan utama.
- Secondary untuk tindakan alternatif.
- Ghost untuk aksi ringan.
- Danger untuk tindakan destruktif.
- Disabled saat tindakan tidak tersedia.
- Loading saat proses berjalan.

### Forms

- Label selalu terlihat.
- Validasi ditampilkan dekat field.
- Error message harus spesifik.
- Field opsional diberi penanda opsional.
- Jangan menghapus isi form ketika validasi gagal.

### Destructive Actions

Penghapusan toko, pesanan, atau data penting harus memiliki:

- Dialog konfirmasi.
- Penjelasan dampak.
- Tombol batal.
- Tombol konfirmasi yang jelas.

### Feedback

Setiap tindakan penting harus memberikan feedback:

- Berhasil disimpan.
- Gagal disimpan.
- Import selesai.
- Data tidak valid.
- Backup berhasil.
- Warna palet diterapkan.

## 9. Responsive & Accessibility

- Target sentuh minimal sekitar 44x44px.
- Kontras teks memadai di atas panel kaca.
- Fokus keyboard terlihat (`outline: 2px solid var(--primary)`).
- Form memiliki label.
- Icon button memiliki accessible label.
- Jangan mengandalkan warna saja.
- Layout harus bekerja pada ukuran layar Android umum.
- Hormati `prefers-reduced-motion` bila menambah animasi.

## 10. Offline UI

Tampilkan status penyimpanan lokal secara jelas bila relevan.

Tidak perlu menampilkan indikator internet sebagai syarat penggunaan.

Ketika operasi database berlangsung:

- Tampilkan loading.
- Hindari submit berulang.
- Tampilkan error jika gagal.
- Jangan berpura-pura berhasil.

## 11. Design Quality Checklist

Sebelum halaman dinyatakan selesai:

- Apakah hierarki informasi jelas?
- Apakah tampilan nyaman di ponsel?
- Apakah semua tombol memiliki fungsi?
- Apakah state kosong tersedia?
- Apakah error state tersedia?
- Apakah loading state tersedia?
- Apakah form mudah digunakan?
- Apakah warna konsisten dengan palet aktif?
- Apakah data sensitif terlindungi?
- Apakah halaman tetap terlihat baik dengan data panjang?
- Apakah halaman tetap terlihat baik tanpa data?

**Prinsip akhir: desain harus membantu pemilik bisnis mengambil keputusan, bukan sekadar terlihat menarik.**
