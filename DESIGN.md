# DESIGN SYSTEM
# Konveksi Business Manager

**Versi:** 2.1
**Design Direction:** Neo-Brutalism (default), Minimalism, dan Glassmorphism
**Platform:** Android-first  
**Layout:** Responsive Mobile Dashboard

---

## 1. Design Philosophy

Aplikasi harus terasa seperti alat kerja yang tegas dan mudah dipindai: blok warna solid, garis hitam tebal, bayangan keras, dan tipografi berat.

Prinsip:
- Border hitam tebal (2–3px) di setiap permukaan: kartu, tombol, input, tabel, modal.
- Hard shadow offset tanpa blur (`2px 2px 0` sampai `10px 10px 0`) dengan warna hitam.
- Sudut tajam (radius 0) di semua komponen; hanya spinner yang tetap bulat.
- Warna blok padat: kuning, biru listrik, hijau, merah, oranye, krem.
- Tipografi tebal: judul uppercase 900, label uppercase 800.
- Kontras teks minimal WCAG AA di atas semua blok warna.
- Interaksi "tekan": tombol terangkat saat hover dan turun saat ditekan.

Hindari pada tema Neo-Brutalism (default):
- Gradient dan glassmorphism.
- Soft shadow, blur, atau elevasi halus.
- Sudut membulat besar dan badge pill.
- Warna pastel pucat tanpa border hitam.
- Emoji sebagai pengganti icon.
- Ukuran font yang tidak konsisten.

Tema alternatif dijelaskan di bagian **Theme System**; aturan layout, hierarki informasi, kontras, dan aksesibilitas tetap berlaku untuk semua tema.

## 2. Visual Identity

### Color Palette

| Token | Color | Usage |
|---|---|---|
| Ink | #0A0A0A | Border, teks utama, shadow, nav aktif |
| Background | #FFF4DC | Latar utama (krem) |
| Surface | #FFFFFF | Kartu dan panel |
| Yellow | #FFD43B | Sidebar, header tabel, KPI default, aksen |
| Yellow Soft | #FFF3BF | Form actions, highlight, panel catatan |
| Primary | #2B5CFF | Primary action, fokus, link |
| Primary Dark | #1E45D8 | Hover primary action |
| Success | #0A7A43 | Profit dan sukses |
| Success Soft | #B9F6CA | Badge/KPI/alert sukses |
| Warning | #B45309 | Peringatan |
| Warning Soft | #FFE8A3 | Badge/KPI/alert peringatan |
| Danger | #D92D20 | Kerugian dan destruktif |
| Danger Soft | #FFC9C5 | Badge/KPI/alert bahaya |
| Info | #0B6BCB | Informasi |
| Info Soft | #BFE6FF | Badge/KPI/alert informasi |

### Platform Identity

- Shopee: garis atas kartu oranye (#EE4D2D) sebagai penanda platform.
- TikTok Shop: garis atas kartu hitam (#0A0A0A).
- Platform lain: garis atas kartu biru primer.
- Warna platform hanya menjadi penanda toko atau platform.

### Semantic Colors

- Keuntungan: hijau di atas tint hijau.
- Kerugian: merah di atas tint merah.
- Informasi: biru di atas tint biru.
- Peringatan: amber di atas tint kuning.
- Netral: krem/abu di atas tint netral.

Warna tidak boleh menjadi satu-satunya cara untuk menyampaikan status. Tambahkan label atau ikon.

### Theme System

Tampilan diatur oleh atribut `data-theme` pada `<html>` dengan tiga pilihan. Preferensi disimpan di `localStorage` (`manka.theme`) dan hanya berlaku di perangkat tersebut; tidak ikut backup data.

| Tema | `data-theme` | Karakter visual |
| --- | --- | --- |
| Neo-Brutalism | `brutalism` | Default. Border hitam tebal, hard shadow, radius 0, blok warna berani, judul uppercase berat. |
| Minimalism | `minimalism` | Latar `#F7F8FA`, permukaan putih, border 1px `#E4E7EC`, sudut 8–12px, bayangan lembut, aksen biru `#2563EB`, judul dan tombol non-uppercase. |
| Glassmorphism | `glassmorphism` | Latar gradien indigo–pink–cyan, panel translusen dengan `backdrop-filter` blur, sudut 12–18px, aksen gradien indigo–ungu, bayangan berwarna lembut. |

Prinsip implementasi tema:

- Token dasar di `src/styles/main.css`: `--border-width`, `--border-color`, `--radius*`, `--shadow-hard-*`, `--divider-*`, `--modal-backdrop`, `--spinner-track`, `--toast-accent-width`, `--neutral-soft`, `--disabled-bg`.
- Override tema berada di `src/styles/themes/minimalism.css` dan `src/styles/themes/glassmorphism.css`, diimpor setelah `main.css`.
- Jangan menulis nilai border, radius, atau shadow baru yang mengabaikan token pada komponen bersama.
- Semua tema wajib menjaga kontras teks WCAG AA, fokus keyboard terlihat, target sentuh memadai, dan status yang tidak bergantung pada warna saja.
- Perubahan tema tidak boleh mengubah data, rute, atau fungsi halaman.
- Meta `theme-color` mengikuti tema aktif (`#FFF4DC`, `#F7F8FA`, `#EEF2FF`).

Kontrol tema:

- Tombol siklus di topbar (ikon palet + nama tema aktif di desktop, ikon saja di mobile dengan `aria-label` yang menyebut tema aktif) memutar urutan Neo-Brutalism → Minimalism → Glassmorphism.
- Kartu **Tema tampilan** di Pengaturan menampilkan tiga opsi dengan pratinjau mini, status aktif, dan `aria-pressed`; memilih opsi langsung menerapkan tema dan menampilkan toast konfirmasi.

## 3. Typography

Font: Inter (400, 500, 600, 700, 800, 900) dengan system UI fallback.

| Element | Size | Weight | Catatan |
|---|---:|---:|---|
| Page title | clamp(26–40px) | 900 | Uppercase, tracking rapat |
| Section title | 18px | 900 | Uppercase |
| Card title | 14px | 800 | Uppercase |
| Form/field label | 11px | 800 | Uppercase, tracking 0.05em |
| Body | 14px | 400–500 | Line-height 1.55 |
| Caption | 12px | 500 | |
| KPI value | 22–30px | 900 | Tracking -0.04em |
| Button | 12.5px | 800 | Uppercase, tracking 0.04em |

Gunakan line-height yang nyaman dan jangan terlalu banyak variasi ukuran font dalam satu layar.

## 4. Layout System

### Desktop / Tablet

- Sidebar kiri kuning (#FFD43B) dengan border kanan 3px hitam; item aktif blok hitam dengan teks kuning.
- Main content di sebelah kanan dengan latar krem.
- Topbar sticky dengan border bawah 3px hitam untuk tanggal, pencarian, dan status data lokal.
- Konten menggunakan grid responsif; kartu memakai hard shadow 5px.

### Mobile

- Header ringkas dengan border bawah 3px hitam.
- Bottom navigation kuning dengan border atas 3px hitam; item aktif blok hitam.
- Konten satu kolom; tombol utama mudah dijangkau ibu jari.
- Tabel berubah menjadi kartu dengan border 2px hitam dan hard shadow 3px.
- Form menggunakan lebar penuh; aksi form menempel nyaman.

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

- Semua komponen: 0 (sudut tajam).
- Pengecualian: spinner loading tetap bulat.

### Shadows

Hard shadow tanpa blur, selalu offset kanan-bawah:

- Small: `2px 2px 0 #0A0A0A`.
- Medium: `4px 4px 0 #0A0A0A`.
- Large: `8px 8px 0 #0A0A0A`.
- Modal: `10px 10px 0 #0A0A0A`.

Hover mengangkat elemen (`translate(-2px, -2px)`) dengan shadow lebih panjang; active menekan elemen (`translate(2px, 2px)`) dengan shadow 1px.

## 5. Navigation

Menu utama:

1. Dashboard
2. Toko
3. Pesanan
4. Produk
5. Keuangan
6. Laporan
7. Pengaturan

Menu Keuangan dapat memiliki submenu:
- Biaya marketplace.
- Iklan.
- Operasional.
- Refund.
- Settlement.

Pada mobile, gunakan bottom navigation untuk menu yang paling sering digunakan dan sediakan menu lainnya melalui halaman navigasi tambahan.

## 6. Page Design

### 6.1 Dashboard

Susunan:

1. Header dengan judul dan filter periode.
2. Filter toko.
3. KPI omzet, penjualan bersih, dan keuntungan.
4. Grafik penjualan.
5. Grafik keuntungan.
6. Ringkasan biaya.
7. Performa toko.
8. Transaksi terbaru.

KPI harus memiliki:
- Label.
- Nilai.
- Periode.
- Perbandingan jika tersedia.

Jangan menggunakan angka contoh seolah-olah data asli.

### 6.2 Store List

Tampilkan daftar toko dalam bentuk card atau list.

Setiap item:
- Logo atau icon platform.
- Nama toko.
- Platform.
- Status aktif/arsip.
- Ringkasan performa jika diperlukan.
- Tombol detail.

### 6.3 Store Profile

Halaman detail toko memiliki tab:

- Ringkasan.
- Profile Toko.
- Pesanan.
- Keuangan.
- Iklan.

Profile Toko berisi:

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
- Search nomor pesanan.
- Tombol tambah pesanan.
- Tombol import.

Tabel desktop:
- Nomor pesanan.
- Toko.
- Tanggal.
- Total.
- Status.
- Aksi.

Mobile:
- Card pesanan.
- Nomor pesanan terlihat jelas.
- Total dan status mudah dipindai.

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

### 6.6 Financial Pages

Gunakan pemisahan visual yang jelas untuk:
- Pendapatan.
- Potongan.
- Biaya.
- Refund.
- Pencairan.
- Keuntungan.

Nilai negatif harus mudah dikenali.

Jangan menyatukan seluruh transaksi keuangan menjadi satu angka tanpa rincian.

### 6.7 Reports

- Filter tanggal.
- Filter toko.
- Ringkasan metrik.
- Tabel rincian.
- Grafik bila relevan.
- Export.

Sediakan empty state jika tidak ada data.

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
- Theme Picker (kartu pratinjau tema dengan status aktif) dan tombol siklus tema di topbar.

Semua komponen harus reusable dan konsisten di ketiga tema.

## 8. Interaction Design

### Button

- Primary untuk tindakan utama.
- Secondary untuk tindakan alternatif.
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

## 9. Responsive & Accessibility

- Target sentuh minimal sekitar 44x44px.
- Kontras teks memadai.
- Fokus keyboard terlihat.
- Form memiliki label.
- Icon button memiliki accessible label.
- Jangan mengandalkan warna saja.
- Layout harus bekerja pada ukuran layar Android umum.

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
- Apakah warna konsisten?
- Apakah data sensitif terlindungi?
- Apakah halaman tetap terlihat baik dengan data panjang?
- Apakah halaman tetap terlihat baik tanpa data?

**Prinsip akhir: desain harus membantu pemilik bisnis mengambil keputusan, bukan sekadar terlihat menarik.**