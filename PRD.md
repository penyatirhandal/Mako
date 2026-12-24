# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Mabu - management business

**Versi:** 3.0  
**Status:** Final Specification  
**Platform:** Android APK, browser, dan Linux (offline-first)  
**Frontend:** HTML5, CSS3, TypeScript  
**Build Tool:** Vite  
**Mobile Framework:** Capacitor  
**Desktop Runtime:** Electron  
**Database:** SQLite native (Android) / `sql.js` + IndexedDB (browser & Linux)  
**Timezone:** Asia/Jakarta  
**Currency:** IDR (Rupiah)

---

## 1. Product Overview

Mabu - management business adalah aplikasi manajemen bisnis **offline-first** untuk mengelola beberapa toko marketplace, khususnya Shopee dan TikTok Shop. Seluruh data tersimpan di perangkat; tidak ada backend, cloud, akun, atau login.

Aplikasi membantu pemilik bisnis memantau:

- Penjualan setiap toko.
- Pesanan dan produk.
- Harga jual dan HPP.
- Biaya operasional.
- Refund dan retur.
- Settlement/pencairan dana.
- Saldo kas, bank, dan e-wallet.
- Laba kotor dan laba operasional.
- Laporan bisnis dan ekspor.

## 2. Product Goals

1. Menggabungkan pengelolaan beberapa toko dalam satu aplikasi.
2. Mengetahui keuntungan sebenarnya, bukan hanya omzet.
3. Memisahkan data dan transaksi setiap toko.
4. Menyediakan laporan harian, mingguan, bulanan, tahunan, dan periode khusus.
5. Menyimpan seluruh data secara lokal tanpa server dan tanpa internet.
6. Memungkinkan backup dan restore data yang aman dan portabel.
7. Menyediakan pengalaman penggunaan yang cepat, sederhana, dan profesional.

## 3. Non-Goals dan Ruang Lingkup

Fitur berikut tidak termasuk dalam produk:

- Login, registrasi, atau autentikasi pengguna.
- Cloud database atau backend wajib.
- Sinkronisasi antarperangkat.
- Integrasi API marketplace secara langsung.
- Pengambilan pesanan atau settlement otomatis dari Shopee/TikTok Shop.
- Pembayaran online.
- Sistem multi-user.
- Website backend yang membutuhkan server.

Import data marketplace dilakukan melalui file CSV/XLSX yang diunduh atau disiapkan pengguna.

Fitur lama berikut sudah **dihapus** dari antarmuka dan layanan aktif:

- Produksi dan work order.
- Material dan BOM (HPP diisi manual).
- Biaya marketplace (fee) dan import fee.
- Iklan/kampanye dan pengeluaran iklan.

Data historis pada tabel legacy tidak dihapus, tetapi tidak ikut diekspor ke backup baru dan diabaikan saat restore backup lama.

## 4. Technical Architecture

### 4.1 Technology Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (Glassmorphism) |
| Programming | TypeScript |
| Build | Vite |
| Mobile Runtime | Capacitor 8 |
| Desktop Runtime | Electron 45 |
| Database browser & Linux | `sql.js` (SQLite WASM), byte database di IndexedDB |
| Database Android | `@capacitor-community/sqlite` |
| Charts | Chart.js |
| Icons | Lucide |
| Export Spreadsheet | ExcelJS |
| PDF | jsPDF + jspdf-autotable |
| File Storage | Capacitor Filesystem/Share |
| Enkripsi | Web Crypto AES-GCM 256, PBKDF2-SHA-256 untuk backup |
| Testing | Vitest dengan `sql.js` asli di Node |

Tidak ada permintaan jaringan saat runtime. Semua aset inti (termasuk font Inter dan ikon) tersedia secara lokal.

### 4.2 Architecture Rules

- UI tidak boleh mengakses SQLite secara langsung.
- Semua operasi database harus melalui repository.
- Business logic dipisahkan dari UI dan halaman.
- Semua transaksi keuangan menggunakan transaksi database.
- Database menggunakan migration versioning (skema terbaru: versi 5).
- Browser dan Linux memakai adapter SQLite `sql.js` dengan persistensi IndexedDB.
- Android memakai SQLite native.
- LocalStorage hanya untuk preferensi tampilan (palet warna), bukan database utama.
- Tidak ada ketergantungan internet untuk fitur inti.
- Perhitungan keuangan terpusat di satu service dan memiliki unit test.
- Identifier penyimpanan legacy (`manka-local-database`, database native `manka`, kunci `manka.encryption.key.v1`, skema `manka://`, app ID Android `id.manka.konveksi`) dipertahankan agar data dan pembaruan pengguna lama tetap bekerja.

### 4.3 Project Structure

```text
database/migrations/       Skema SQL dan migrasi berversi 1–5 (termasuk tabel legacy)
src/
├── app/                   Bootstrap, router hash, layout, navigasi, registry halaman
├── components/ui/         Komponen UI, ikon, grafik, toast, filter
├── core/
│   ├── calculations/      Rumus finansial, kalkulasi pesanan, laba produk
│   ├── crypto/            Enkripsi AES-GCM, envelope backup, secret store
│   ├── database/          Adapter SQLite web (sql.js) dan native (Capacitor)
│   ├── import-export/     Parser CSV/XLSX, ekspor laporan, penyimpanan file
│   ├── repositories/      Akses tabel dan transaksi
│   ├── services/          Logika aplikasi: toko, produk, pesanan, impor, backup, laporan
│   ├── theme.ts           Metadata, persistensi, dan siklus palet Glassmorphism
│   └── utils/             Validasi, tanggal, uang
├── modules/               Halaman per modul (dashboard, toko, produk, dst.)
├── styles/                CSS responsif, token desain, tema Glassmorphism
├── types/                 Tipe domain dan entitas
└── main.ts                Entry point aplikasi
android/                   Proyek Capacitor Android (ikon launcher & splash)
electron/                  Proses utama Electron, protokol manka://, jendela, unduhan
build/                     Ikon aplikasi untuk Electron, AppImage, dan .deb
public/                    Ikon web/PWA, manifest, aset brand Mabu
tests/                     Test Vitest dengan database sql.js asli
```

Routing memakai hash (`#/...`) agar kompatibel dengan WebView tanpa server. Rute statis seperti `#/orders/new` didaftarkan sebelum rute `:id`.

## 5. Core Business Modules

### 5.1 Dashboard

Dashboard menampilkan ringkasan bisnis dari data aktual:

- KPI omzet, penjualan bersih, laba operasional, dan jumlah pesanan.
- Perbandingan periode.
- Grafik omzet/penjualan bersih dan laba operasional.
- Ringkasan biaya: refund, HPP, biaya operasional, dan settlement diterima.
- Ringkasan saldo kas dan pencairan.
- Performa per toko.
- Ringkasan kesehatan data.
- Transaksi terbaru.

Filter:

- Periode: hari ini, minggu ini, minggu lalu, 7 hari terakhir, 30 hari terakhir, bulan ini, bulan lalu, tahun ini, rentang khusus.
- Toko: semua toko atau toko tertentu.

Semua angka dihitung dari transaksi tersimpan, bukan data dummy. Biaya bersama (tanpa toko) hanya muncul pada total semua toko dan tidak dialokasikan ke toko tertentu.

### 5.2 Store Management

Pengguna dapat:

- Menambahkan toko.
- Mengubah informasi dan profil toko.
- Mengarsipkan toko.
- Menghapus toko dengan aturan aman (toko dengan transaksi terlindungi atau harus diarsipkan).
- Melihat ringkasan dan laporan per toko.
- Membandingkan performa beberapa toko.

Platform toko: Shopee, TikTok Shop, Lainnya.

Setiap toko memiliki identitas unik dan transaksi terkait toko menyimpan `store_id`.

### 5.3 Store Profile

Setiap toko memiliki Profile Toko masing-masing.

| Field | Wajib |
|---|---|
| Nama toko | Ya |
| Platform | Ya |
| Email toko | Tidak |
| Nomor HP | Tidak |
| Kata sandi marketplace | Tidak |
| Nama KTP | Tidak |
| Nomor rekening | Tidak |

Aturan:

- Profile melekat pada satu toko; data tidak boleh tertukar antar toko.
- Kata sandi hanya catatan kredensial marketplace, bukan autentikasi aplikasi.
- Nomor rekening dan kata sandi disimpan terenkripsi AES-GCM 256 (`v1:iv:cipher`).
- Kunci enkripsi dibuat acak per perangkat dan disimpan terpisah dari database melalui Capacitor Preferences.
- Data sensitif tidak muncul di dashboard, daftar umum, atau laporan.
- Tampilan kata sandi dan rekening disamarkan secara default; pengguna harus melakukan tindakan eksplisit untuk melihat atau menyalin.
- Aksi tampil/salin dicatat di audit log tanpa menyimpan nilainya.
- Tidak ada login, logout, registrasi, atau autentikasi aplikasi.

### 5.4 Product Management

Data produk:

- Nama produk.
- SKU unik.
- Kategori.
- Varian.
- Harga jual.
- HPP manual.
- Status aktif/nonaktif.
- Catatan.

HPP mendukung riwayat perubahan (`product_costs`) dan harga jual mendukung riwayat perubahan (`product_prices`).

Perubahan HPP tidak mengubah keuntungan pesanan lama. Setiap item pesanan menyimpan snapshot HPP saat transaksi dibuat atau diimpor.

HPP diisi manual; tidak ada BOM, material, atau kalkulasi HPP dari komponen.

### 5.5 Order Management

Data pesanan:

- Nomor pesanan marketplace.
- Toko.
- Tanggal pesanan.
- Status pesanan.
- Item: produk, nama snapshot, SKU, kuantitas, harga satuan, snapshot HPP.
- Diskon penjual.
- Diskon marketplace (informasi; tidak mengurangi pendapatan penjual).
- Ongkir dibayar pembeli.
- Nilai pencairan jika tersedia.
- Catatan.

Status: Pending, Processing, Shipped, Delivered, Completed, Cancelled, Returned, Refunded.

Aturan:

- Nomor pesanan unik per toko.
- Status `pending`, `processing`, `shipped`, `delivered`, dan `completed` dihitung sebagai pendapatan.
- Pesanan `cancelled`, `returned`, dan `refunded` tidak dihitung sebagai penjualan.
- Refund selesai mengurangi pendapatan satu kali sesuai nilai aktual.
- Import ulang tidak menggandakan pesanan.
- Status marketplace dipetakan ke status internal.
- Detail pesanan menampilkan estimasi laba, tanpa tahap produksi atau biaya marketplace.

### 5.6 Operational Expenses

Kategori biaya:

- Gaji.
- Listrik.
- Internet.
- Sewa.
- Perawatan mesin.
- Bahan pendukung.
- Transportasi.
- Lainnya.

Data: tanggal, toko terkait atau biaya bersama, kategori, nominal, deskripsi, catatan bukti opsional, rekening sumber dana, dan status sudah dibayar.

Aturan:

- Biaya bersama dicatat tanpa `store_id` dan ditampilkan sebagai biaya bisnis bersama.
- Biaya hanya mengurangi saldo kas jika ditandai sudah dibayar dan memiliki rekening sumber dana.
- Biaya operasional mengurangi laba operasional pada periode tanggal biaya.

### 5.7 Refund & Returns

Data refund: pesanan/toko terkait, tanggal refund, nilai refund, jumlah barang, alasan, status (`pending`, `completed`, `rejected`), catatan, rekening, dan settlement terkait opsional.

Aturan:

- Hanya refund berstatus `completed` yang mengurangi pendapatan.
- Refund pada pesanan yang tidak dihitung sebagai pendapatan tidak mengurangi pendapatan lagi.
- Refund yang sudah tercermin dalam settlement tidak boleh dikurangkan dua kali: refund yang tertaut settlement tidak membuat kas keluar tambahan.
- Refund selesai tanpa settlement mencatat kas keluar bila rekening diisi.

### 5.8 Settlement & Payout

Data settlement: nomor settlement, toko, tanggal settlement, total penjualan, total potongan, total pencairan, status (`pending`, `received`), catatan, dan rekening tujuan.

Aturan:

- Nomor settlement unik per toko.
- Settlement adalah arus kas, bukan pendapatan; tidak menambah omzet.
- Settlement berstatus `received` wajib memiliki rekening tujuan dan langsung mencatat kas masuk sebesar total pencairan.
- Settlement `pending` tidak memposting kas.
- Potongan dan refund yang sudah termasuk dalam pencairan tidak membuat kas keluar tambahan.
- Peringatan ditampilkan bila `total penjualan − total potongan ≠ total pencairan`.

### 5.9 Cash & Accounts

Rekening kas memiliki:

- Nama rekening.
- Jenis: tunai (`cash`), bank (`bank`), e-wallet (`ewallet`).
- Status aktif/arsip.
- Saldo awal (`opening_balance ≥ 0`).
- Catatan.

Fitur:

- Ringkasan saldo semua rekening.
- Buku besar mutasi kas dengan filter dan pencarian.
- Transfer antar dua rekening aktif: membuat dua mutasi sekaligus (kas keluar asal dan kas masuk tujuan).
- Rekonsiliasi: membandingkan saldo rekening/statement dengan saldo buku pada tanggal tertentu; selisih dapat dibukukan sebagai penyesuaian kas.
- Penyesuaian kas manual (masuk/keluar) untuk koreksi yang tidak berasal dari settlement, biaya, refund, atau transfer.

Aturan:

- Saldo = saldo awal + seluruh mutasi masuk − seluruh mutasi keluar.
- Mutasi dari settlement, biaya operasional, dan refund disinkronkan otomatis saat data sumber dibuat, diubah, atau dihapus.
- Transfer, rekonsiliasi, dan penyesuaian tidak memengaruhi omzet atau laba.
- Baris kas legacy bersumber `advertising_expense` tetap dapat ditampilkan di buku besar untuk kompatibilitas data, tanpa fitur iklan aktif.

### 5.10 Reports

Laporan tersedia untuk periode: hari ini, minggu ini, minggu lalu, 7 hari terakhir, 30 hari terakhir, bulan ini, bulan lalu, tahun ini, dan rentang khusus; untuk semua toko atau per toko.

Tab laporan:

- Ringkasan keuangan: omzet, diskon, refund, penjualan bersih, HPP, laba kotor, biaya operasional, laba operasional, margin, rata-rata nilai pesanan, dan rincian harian/periode.
- Laba per produk: penjualan bersih, HPP, laba kotor, margin, dan kontribusi per produk.

Format ekspor: CSV, Excel (XLSX), dan PDF (`mabu-laporan-*`) dari data aktual. Semua ekspor berjalan offline.

### 5.11 Import & Templates

Import marketplace mendukung:

- Pesanan (`orders`) — halaman **Pesanan → Import**.
- Settlement (`settlements`) — halaman **Keuangan → Settlement → Import laporan**.

Format CSV atau XLSX, maksimal 12 MB. Alur wizard: pilih toko/file (dan rekening untuk settlement), petakan kolom, pratinjau baris siap/duplikat/bermasalah, eksekusi transaksional, dan ringkasan hasil. Baris gagal tidak membatalkan baris valid. Detail error disimpan di riwayat import.

Template import:

- Menyimpan pemetaan kolom per marketplace dan jenis import.
- Dikelola di **Lainnya → Template import** atau disimpan dari wizard.
- Hanya jenis `orders` dan `settlements` yang aktif.
- Template legacy berjenis `fees` disembunyikan dari UI/layanan aktif dan tidak dapat dibuka, tetapi barisnya tetap tersimpan di database dan backup.

### 5.12 Data Health

Halaman **Kesehatan** memeriksa:

- Produk aktif dengan HPP 0.
- Settlement berstatus `pending` lebih dari 7 hari.
- Backup yang belum pernah dibuat atau sudah lebih dari 7 hari.

Setiap temuan menampilkan jumlah, daftar maksimal beberapa item, dan tautan tindakan ke halaman terkait.

### 5.13 Settings, Audit, dan Informasi

Halaman **Pengaturan** memuat:

- Warna palet Glassmorphism (lima pilihan).
- Informasi keamanan data lokal dan kunci enkripsi.
- Buat backup dan pulihkan backup.
- Riwayat import beserta detail error per batch.
- Audit log aktivitas (tanpa nilai sensitif).
- Informasi aplikasi: versi, zona waktu Asia/Jakarta, mata uang IDR, penyimpanan SQLite lokal, mode offline-first, dan format backup `.mabu` (mendukung `.manka` lama).

### 5.14 Tampilan Glassmorphism & Palet

Mabu hanya memiliki satu tema: **Glassmorphism**. Tidak ada tema Neo-Brutalism atau Minimalism dan tidak ada pergantian tema.

Lima palet warna: Indigo (default), Zamrud, Mawar, Mentari, dan Samudra. Palet mengubah aksen primer/sekunder, latar, glow, dan warna teks melalui token CSS `--palette-*` serta atribut `data-palette`.

- Preferensi disimpan di `localStorage` dengan kunci `mabu.palette`.
- `<html>` selalu memakai `data-theme="glassmorphism"`.
- Pengguna dapat memutar palet lewat tombol **Ganti warna palet** di topbar atau memilih kartu palet di Pengaturan.
- Pilihan palet tidak ikut tersimpan dalam backup data.

## 6. Financial Calculation Rules

Gunakan integer Rupiah untuk penyimpanan dan perhitungan nilai uang. Jangan gunakan floating point untuk uang. Tanggal bisnis menggunakan `YYYY-MM-DD` dengan zona waktu Asia/Jakarta.

Definisi:

**Omzet (penjualan kotor)**
= Σ (`kuantitas × harga satuan`) pada item pesanan berstatus pendapatan.

**Diskon penjual**
= Diskon yang ditanggung penjual pada pesanan berstatus pendapatan.

**Diskon marketplace**
= Diskon yang ditanggung marketplace; hanya informasi dan tidak mengurangi pendapatan penjual.

**Refund**
= Σ refund berstatus `completed` pada pesanan berstatus pendapatan, dihitung satu kali.

**Penjualan bersih**
= Omzet − diskon penjual − refund.

**HPP terjual**
= Σ (`kuantitas × snapshot HPP item`) pada pesanan berstatus pendapatan.

**Laba kotor**
= Penjualan bersih − HPP terjual.

**Biaya operasional**
= Σ biaya operasional pada periode; biaya bersama hanya masuk saat filter semua toko.

**Laba operasional**
= Laba kotor − biaya operasional.

**Margin operasional**
= `laba operasional / penjualan bersih × 100%` (N/A bila penjualan bersih ≤ 0).

**Laba per produk**
= Penjualan bersih produk − HPP produk, dengan diskon penjual dan refund level pesanan dialokasikan proporsional terhadap omzet item.

Aturan penting:

- Jangan menghitung biaya atau refund yang sama dua kali.
- Settlement bukan pendapatan dan tidak menambah omzet.
- Refund yang sudah masuk penjualan bersih tidak boleh dikurangkan kembali dari pendapatan.
- Refund yang sudah tercermin dalam settlement tidak membuat kas keluar tambahan.
- Pesanan `cancelled`, `returned`, dan `refunded` tidak dihitung sebagai penjualan.
- Perhitungan saldo kas memakai mutasi aktual, bukan laba.
- Rumus terpusat di `src/core/calculations/financialCalculations.ts` dan `orderMath.ts`, serta diuji dengan unit test.

## 7. Database Design

Skema database berversi hingga **versi 5**. File migrasi 1–5 dipertahankan untuk kompatibilitas data pengguna lama.

Tabel aktif:

- `app_settings`
- `stores`
- `products`
- `product_costs`
- `product_prices`
- `orders`
- `order_items`
- `operational_expenses`
- `settlements`
- `refunds`
- `cash_accounts`
- `cash_entries`
- `cash_transfers`
- `cash_reconciliations`
- `import_templates`
- `import_batches`
- `import_errors`
- `audit_logs`

Tabel legacy yang tetap ada di database tetapi tidak dipakai UI/layanan aktif dan tidak diekspor ke backup baru:

- `marketplace_fees`
- `advertising_campaigns`
- `advertising_expenses`
- `work_orders`
- `work_order_stages`
- `materials`
- `product_bom_items`

Profile toko disimpan pada tabel `stores`, bukan tabel user.

Constraint dan aturan data:

- Primary key pada setiap tabel.
- Foreign key dan index pada tanggal, `store_id`, SKU, status, dan kolom pencarian utama.
- Unique `(store_id, marketplace_order_id)` untuk pesanan marketplace.
- Unique `(store_id, settlement_no)` untuk settlement.
- Nomor rekening dan kata sandi toko disimpan terenkripsi.
- Penghapusan toko yang masih memiliki transaksi dibatasi atau menggunakan arsip.
- Semua nominal uang disimpan sebagai integer Rupiah.

## 8. Import & Export

Import:

- Format CSV dan XLSX, maksimal 12 MB.
- Pratinjau sebelum simpan.
- Pemetaan kolom otomatis atau manual.
- Template pemetaan tersimpan per marketplace + jenis import.
- Validasi tipe data, tanggal, dan nominal.
- Deteksi duplikasi; import ulang melewati data yang sudah ada.
- Ringkasan baris berhasil, duplikat, dan gagal.
- Laporan error per baris tersimpan di riwayat import.
- Eksekusi baris valid dalam satu transaksi database.
- Kolom asing (misalnya kolom biaya marketplace pada file pesanan lama) diabaikan.
- Semua proses berjalan offline.

Export laporan:

- CSV, Excel (XLSX), PDF.
- Nama file `mabu-laporan-*`.
- Hanya memuat data aktual dan kolom fitur aktif.
- Di browser file diunduh; di Android file ditulis ke Cache lalu dibagikan lewat Share sheet; di Linux/browser memakai dialog simpan native bila tersedia.

## 9. Backup & Restore

Backup wajib tersedia di **Pengaturan**.

Fitur:

- Backup seluruh tabel aktif beserta kunci enkripsi profil toko.
- File backup baru: `mabu-backup-<tanggal>.mabu`.
- Envelope JSON `format: "mabu-backup"`, `version: 1`, PBKDF2-SHA-256 + AES-GCM.
- Kata sandi minimal 8 karakter.
- Restore dari file `.mabu` maupun backup legacy `.manka` (`manka-backup`).
- Validasi file, kata sandi, versi skema, dan struktur tabel aktif sebelum restore.
- Ringkasan tabel ditampilkan sebelum eksekusi.
- Konfirmasi eksplisit dengan mengetik `PULIHKAN` sebelum menimpa data.
- Peringatan sebelum menimpa data dan saran membuat backup terbaru.
- Restore berjalan dalam satu transaksi: tabel aktif lama diganti data backup, kunci enkripsi diganti, lalu aplikasi kembali ke dashboard.
- Tabel legacy (fitur yang sudah dihapus) tidak diekspor ke backup baru dan tidak disentuh saat restore.
- Tabel/kolom asing pada backup lama diabaikan; tabel aktif wajib ada dengan kolom sesuai versi skemanya.
- Backup dari versi skema aplikasi yang lebih baru ditolak dengan pesan pembaruan aplikasi.
- File rusak atau kata sandi salah menghasilkan pesan error yang jelas.
- Backup harus dapat disalin keluar aplikasi (unduh/share/simpan file native).

## 10. Security & Privacy

- Tidak ada autentikasi aplikasi.
- Data disimpan lokal di perangkat.
- Data sensitif profile toko dienkripsi AES-GCM 256.
- Encryption key tidak boleh ditulis di source code dan tidak boleh berada di database utama.
- Jangan mencatat password atau nomor rekening dalam log.
- Jangan menampilkan data sensitif pada dashboard, laporan, URL, atau pesan error.
- Aksi tampil/salin data sensitif dicatat di audit log tanpa nilai.
- Berikan peringatan bahwa siapa pun yang dapat membuka perangkat dan aplikasi berpotensi mengakses data bisnis.
- Backup dilindungi kata sandi dan memuat kunci enkripsi profil; simpan file dan kata sandi secara terpisah.
- Enkripsi at-rest ini melindungi data ketika tersimpan, bukan dari perangkat yang sudah di-root atau malware dengan akses penuh.

## 11. UX Requirements

- Tampilan selalu Glassmorphism dengan palet warna yang dapat dipilih.
- Navigasi mudah digunakan di layar ponsel: sidebar desktop dan bottom navigation mobile.
- Menu utama: Dashboard, Toko, Pesanan, Produk, Keuangan, Laporan, Kesehatan, Pengaturan; submenu Keuangan: Ringkasan, Kas & rekening, Operasional, Refund, Settlement.
- Menu mobile: Dashboard, Pesanan, Produk, Keuangan, Lainnya.
- Dashboard ringkas dan mudah dipindai.
- Form input tidak berlebihan; label selalu terlihat dan validasi dekat field.
- Loading, empty state, success state, dan error state tersedia.
- Konfirmasi untuk tindakan destruktif.
- Format uang menggunakan Rupiah; format tanggal Indonesia.
- Semua fitur inti tetap berfungsi tanpa internet.
- Tidak ada menu atau tombol untuk fitur yang sudah dihapus.

## 12. Acceptance Criteria

Aplikasi dinyatakan memenuhi kebutuhan apabila:

1. Aplikasi dapat dijalankan tanpa internet di Android, browser, dan Linux.
2. Data tersimpan permanen di SQLite/IndexedDB sesuai platform.
3. Data tetap tersedia setelah aplikasi ditutup dan dibuka kembali.
4. Banyak toko dapat dikelola dengan data dan profile terpisah.
5. Kata sandi profile tidak dipakai untuk login dan tidak tampil tanpa tindakan pengguna.
6. Pesanan tidak tercampur antar toko.
7. Import pesanan dan settlement tidak menghasilkan duplikasi.
8. Laporan dan dashboard menghitung nilai keuangan dengan benar sesuai rumus.
9. Refund dan settlement tidak dihitung ganda.
10. Saldo kas mengikuti rekening, mutasi, transfer, rekonsiliasi, dan penyesuaian.
11. Backup `.mabu` dan restore berhasil; backup lama `.manka` tetap dapat dipulihkan.
12. Data sensitif tidak tampil tanpa tindakan pengguna dan tidak masuk log/laporan.
13. Tema hanya Glassmorphism dengan lima palet yang dapat diganti dan tersimpan di perangkat.
14. Tidak ada fitur, menu, atau rute aktif untuk Produksi, Material/BOM, biaya marketplace, atau iklan.
15. Tidak ada fitur inti yang menggunakan data dummy.
16. Tidak ada tombol yang tidak memiliki fungsi.

## 13. Development Priorities

Implementasi saat ini telah mencakup seluruh fase inti:

**Phase 1 — Foundation**
- Vite, TypeScript, Capacitor, Electron, routing hash, layout, navigasi, migrasi, repository, adapter database web/native.

**Phase 2 — Store & Product**
- Manajemen toko, profile toko terenkripsi, produk, varian, riwayat HPP dan harga jual.

**Phase 3 — Transactions**
- Pesanan, item dengan snapshot HPP, biaya operasional, refund, settlement, kas/rekening, transfer, rekonsiliasi, penyesuaian.

**Phase 4 — Business Finance**
- Perhitungan finansial terpusat, laba produk, dashboard, laporan, ekspor CSV/XLSX/PDF.

**Phase 5 — Import & Reliability**
- Import pesanan/settlement, template pemetaan, backup/restore terenkripsi, audit log, kesehatan data.

**Phase 6 — Branding & Simplification**
- Rebrand Mabu - management business, ikon Mabu, Glassmorphism-only dengan lima palet, penghapusan fitur Produksi/Material/BOM/biaya marketplace/iklan dengan tetap menjaga kompatibilitas data legacy.

## 14. Definition of Done

Fitur tidak boleh dianggap selesai hanya karena tampilannya sudah dibuat.

Setiap fitur wajib:

- Memiliki UI.
- Memiliki validasi.
- Memiliki business logic.
- Terhubung ke repository.
- Tersimpan di database.
- Memiliki loading dan error state.
- Memiliki pengujian yang relevan.
- Berfungsi pada Android (serta browser dan Linux sesuai target).
- Tidak bergantung pada internet jika termasuk fitur offline.

**Dokumen ini menjadi sumber utama kebutuhan produk. Jika implementasi bertentangan dengan PRD, PRD harus dijadikan acuan.**
