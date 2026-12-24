# Mabu - management business

Aplikasi manajemen bisnis **offline-first** untuk mengelola toko marketplace, produk, pesanan, keuangan, dan laporan usaha. Tidak ada backend, cloud, akun, atau login: seluruh data tersimpan di perangkat. Dibangun sebagai SPA TypeScript/Vite untuk browser, dibungkus Capacitor + SQLite native untuk Android, dan dibungkus Electron untuk Linux dengan `sql.js` + IndexedDB.

Dokumen pendamping:

- `PRD.md` — kebutuhan produk, aturan bisnis, dan acceptance criteria.
- `DESIGN.md` — sistem desain Glassmorphism dan palet warna.
- `AI-ANTI-SLOP.md` — aturan kualitas implementasi.

## Fitur

- **Dashboard** — KPI omzet, penjualan bersih, laba operasional, jumlah pesanan; tren penjualan/laba; ringkasan biaya; performa toko; kesehatan data; saldo kas dan pencairan; transaksi terbaru.
- **Toko** — multi-toko (Shopee, TikTok Shop, lainnya), profil kontak, password marketplace dan rekening bank terenkripsi, arsip toko, dan ringkasan per toko.
- **Produk** — SKU unik, kategori, varian, harga jual, HPP manual, serta riwayat perubahan HPP dan harga jual.
- **Pesanan** — status internal, item pesanan, diskon penjual/marketplace, ongkir, snapshot HPP permanen, pencarian, filter, dan detail laba estimasi.
- **Keuangan** — biaya operasional (per toko atau bersama), refund, settlement, kas/rekening (tunai, bank, e-wallet), buku besar, transfer, rekonsiliasi, dan penyesuaian saldo.
- **Laporan** — periode hari ini, minggu ini/lalu, 7/30 hari, bulan ini/lalu, tahun ini, dan rentang kustom; semua toko atau per toko; laba produk; ekspor CSV, XLSX, dan PDF dari data aktual.
- **Import marketplace** — CSV/XLSX untuk pesanan dan laporan settlement dengan pratinjau, pemetaan kolom, validasi per baris, deteksi duplikat, template pemetaan tersimpan, dan eksekusi transaksional.
- **Template import** — pemetaan kolom tersimpan per marketplace untuk jenis import `Pesanan` dan `Settlement`.
- **Backup/restore** — snapshot logis tabel aktif + kunci enkripsi dalam file `.mabu` yang dilindungi kata sandi; tetap dapat memulihkan backup lama `.manka`.
- **Audit log & kesehatan data** — mencatat perubahan data penting dan akses data sensitif tanpa menyimpan nilainya; memeriksa produk tanpa HPP, settlement pending, dan backup terlambat.
- **Warna palet Glassmorphism** — satu-satunya tema tampilan, dengan lima pilihan warna palet yang tersimpan di perangkat.
- **Responsif** — sidebar desktop dan bottom navigation mobile.
- **Linux** — paket `.deb` x86_64 untuk Debian/Ubuntu atau AppImage x86_64 mandiri untuk distro glibc lain; data lokal di direktori konfigurasi pengguna.
- **Android** — APK debug dengan SQLite native, ikon launcher dan splash Mabu.

### Ruang lingkup saat ini

Fitur **Produksi**, **Material/BOM**, **biaya marketplace**, dan **iklan** sudah dihapus dari antarmuka dan layanan aktif. Data lama tetap aman: tabel legacy tidak dihapus dari database, tidak ikut diekspor ke backup baru, dan diabaikan saat restore backup lama. Template import lama berjenis `fees` disembunyikan dari UI dan layanan aktif, tetapi barisnya tetap tersimpan di database/backup.

## Stack

| Lapisan | Teknologi |
| --- | --- |
| UI | TypeScript, HTML, CSS (tanpa framework UI) |
| Build | Vite, `tsc --noEmit` |
| Database browser & Linux | `sql.js` (SQLite WASM), byte database disimpan di IndexedDB |
| Database Android | `@capacitor-community/sqlite` |
| Android shell | Capacitor 8 |
| Linux shell | Electron 45.3.3, paket `.deb` dan AppImage x86_64 |
| Enkripsi | Web Crypto AES-GCM 256, kunci acak per perangkat via Capacitor Preferences |
| Ekspor | ExcelJS, jsPDF + autotable |
| Grafik | Chart.js |
| Ikon/font | Lucide, Inter (lokal melalui paket npm) |
| Test | Vitest dengan `sql.js` asli di Node |

Tidak ada permintaan jaringan saat runtime. Semua aset dibundel secara lokal.

## Menjalankan di Browser

Prasyarat: Node.js `^20.19.0` atau `>=22.12.0` (sesuai kebutuhan Vite 8) dan npm.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`. Di browser, database SQLite disimpan sebagai byte di IndexedDB dengan nama legacy `manka-local-database` agar data pengguna lama tetap terbaca. Indikator **SQLite dev** muncul di sidebar.

> Inkognito/private mode atau pemblokiran IndexedDB akan membuat data tidak persisten. Jangan membuka aplikasi di dua tab sekaligus karena masing-masing tab memegang salinan database.

Perintah lain:

```bash
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run build       # typecheck + build produksi ke dist/
npm run preview     # pratinjau hasil build
```

## Tema & Warna Palet

Mabu selalu memakai tema **Glassmorphism**: latar gradien lembut, panel kaca translusen dengan `backdrop-filter` blur, sudut membulat, dan bayangan berwarna lembut. Atribut `data-theme` pada `<html>` selalu bernilai `glassmorphism`.

Warna palet mengubah aksen utama, sekunder, latar, glow, dan warna teks tanpa mengganti gaya dasar:

| Palet | `data-palette` | Primer | Sekunder | Latar |
| --- | --- | --- | --- | --- |
| **Indigo** (default) | `indigo` | `#6366F1` | `#8B5CF6` | `#EEF2FF` |
| **Zamrud** | `emerald` | `#10B981` | `#14B8A6` | `#ECFDF5` |
| **Mawar** | `rose` | `#EC4899` | `#C026D3` | `#FFF1F2` |
| **Mentari** | `amber` | `#F59E0B` | `#FB923C` | `#FFFBEB` |
| **Samudra** | `ocean` | `#0EA5E9` | `#06B6D4` | `#F0F9FF` |

Cara mengganti:

1. Klik tombol **Ganti warna palet** di topbar untuk memutar ke palet berikutnya, atau
2. Buka **Pengaturan → Warna palet**, lalu pilih salah satu kartu pratinjau.

Preferensi disimpan di `localStorage` perangkat dengan kunci `mabu.palette` dan diterapkan lewat variabel CSS `--palette-*` serta atribut `data-palette` pada `<html>`. Bila preferensi belum ada atau tidak valid, aplikasi memakai palet Indigo. Perubahan dari tab lain disinkronkan melalui event `storage`; perubahan dalam tab memancarkan event `mabu:palettechange`. Pilihan palet tidak ikut tersimpan di file backup.

Implementasi: `src/core/theme.ts` (metadata, persistensi, siklus palet), `src/themeBoot.ts` (inisialisasi awal untuk mengurangi kilatan tampilan), `src/styles/main.css` (token dasar), dan `src/styles/themes/glassmorphism.css` (gaya Glassmorphism dan token palet).

## Build Android

Prasyarat: JDK 21 dan Android SDK (platform 36, build-tools), dengan `ANDROID_HOME`/`ANDROID_SDK_ROOT` disetel.

```bash
npm run build
npx cap sync android
npx cap open android     # buka Android Studio
# atau
npm run android:build    # build web + sync + ./gradlew assembleDebug
```

Hasil APK debug: `android/app/build/outputs/apk/debug/app-debug.apk`.

APK debug Mabu juga dibangun dan diterbitkan sebagai GitHub Release oleh workflow `.github/workflows/release-debug-builds.yml` saat tag `v*-debug*` di-push atau workflow dijalankan manual.

Konfigurasi Android:

- Nama aplikasi: `Mabu - management business`
- App ID / namespace: `id.manka.konveksi` (dipertahankan agar data dan pembaruan aplikasi lama tetap kompatibel)
- minSdk 24, compileSdk/targetSdk 36
- Gradle 8.14.3, AGP 8.13.0
- Plugin yang tersinkron: SQLite, Filesystem, Preferences, Share
- Ikon launcher dan splash dibuat dari `sakuku.png`

Build debug dapat ditandatangani dengan debug key untuk pengujian, bukan untuk Play Store.

## Build Linux (AppImage dan Debian)

Target Linux resmi adalah **AppImage x86_64** untuk CachyOS/Arch dan distro glibc lain, serta paket **`.deb` amd64/x86_64** untuk Debian/Ubuntu. AppImage berjalan langsung dari satu file tanpa akses root; paket `.deb` terintegrasi dengan `apt` dan membutuhkan akses root saat pemasangan. Tidak ada paket pacman, penandatanganan GPG, atau build ARM.

Prasyarat: Node.js `^20.19.0` atau `>=22.12.0`, npm, dan koneksi internet saat build untuk mengunduh Electron, toolset AppImage, dan `fpm`. Build tidak memerlukan `libfuse2`. Di CachyOS/Arch, build `.deb` memerlukan `libcrypt.so.1` dari paket `libxcrypt-compat`; pada Debian/Ubuntu dependensi ini sudah tersedia.

```bash
npm install
npm run linux:build     # AppImage saja
npm run linux:deb       # paket .deb saja
npm run linux:packages  # keduanya
```

Hasil (nama mengikuti versi di `package.json`):

- `release/Mabu-1.0.1-x86_64.AppImage`
- `release/mabu_1.0.1_amd64.deb`

### Menjalankan AppImage

```bash
chmod +x release/Mabu-1.0.1-x86_64.AppImage
./release/Mabu-1.0.1-x86_64.AppImage
```

AppImage dapat juga dibuka lewat file manager setelah diberi izin eksekusi. Runtime AppImage dibuat statis, sehingga `libfuse2` tidak perlu dipasang. Bila kernel atau lingkungan tidak menyediakan FUSE, gunakan mode ekstraksi:

```bash
APPIMAGE_EXTRACT_AND_RUN=1 ./release/Mabu-1.0.1-x86_64.AppImage
```

### AppImage debug (Arch Linux/CachyOS)

Build debug menghasilkan AppImage x86_64 dengan sourcemap, kode tidak diminifikasi, DevTools yang terbuka otomatis, dan remote debugging Chromium di `http://127.0.0.1:9222`:

```bash
npm run linux:debug
./release/Mabu-1.0.1-x86_64-debug.AppImage
```

Remote debugging hanya mendengarkan di localhost. Variabel lingkungan baru memakai awalan `MABU_*`, dengan fallback lama `MANKA_*` untuk kompatibilitas skrip:

- `MABU_DEBUG_PORT` (fallback `MANKA_DEBUG_PORT`) — port remote debugging, default `9222`.
- `MABU_DEBUG=1` atau argumen `--mabu-debug` (fallback `MANKA_DEBUG=1` / `--manka-debug`) — mode debug pada build non-debug.
- `MABU_USER_DATA_DIR` (fallback `MANKA_USER_DATA_DIR`) — lokasi `userData` kustom.
- `MABU_DOWNLOAD_DIR` (fallback `MANKA_DOWNLOAD_DIR`) — folder unduhan untuk pengujian otomatis.

Workflow GitHub Actions `.github/workflows/release-debug-builds.yml` membangun dan menerbitkan AppImage debug `Mabu-*-debug.AppImage` serta APK debug `Mabu-*-debug.apk` sebagai satu GitHub Release (prerelease, dengan `SHA256SUMS.txt`) saat tag `v*-debug*` di-push atau workflow dijalankan manual. Kedua artifact juga diunggah sebagai artifact workflow.

### Memasang paket Debian

Dari hasil build lokal atau file yang diunduh dari GitHub Release:

```bash
sudo apt install ./release/mabu_1.0.1_amd64.deb
mabu
```

Paket memasang aplikasi di `/opt/Mabu - management business` (mengikuti `productName`), membuat executable `mabu`, serta entri desktop `mabu.desktop` dan ikon. Dependensi Electron dipasang otomatis dari repositori distro; paket tidak menyertakan `libappindicator` yang sudah usang. Untuk menghapus:

```bash
sudo apt remove mabu
```

Data pengguna tidak dihapus oleh perintah tersebut. Paket tidak ditandatangani GPG, jadi unduh hanya dari GitHub Release dan cocokkan `SHA256SUMS` bila tersedia.

Perintah pengembangan:

```bash
npm run linux:run        # build web + jalankan Electron dari source
npm run linux:pack       # bungkus ulang AppImage tanpa build web
npm run linux:pack:deb   # bungkus ulang .deb tanpa build web
```

Penyimpanan Linux:

- Database SQLite (`sql.js`) disimpan sebagai byte di IndexedDB milik Electron.
- Lokasi data mengikuti `userData` Electron, yaitu `~/.config/Mabu - management business` (atau `$XDG_CONFIG_HOME/Mabu - management business`).
- Saat pertama dijalankan, bila direktori baru belum ada dan `~/.config/Manka` ada, isi direktori lama disalin otomatis agar data tetap tersedia.
- Jangan membuka dua instance aplikasi sekaligus; instance kedua hanya memfokuskan jendela yang sudah berjalan.
- Jangan menghapus direktori tersebut kecuali setelah membuat backup.
- Ekspor CSV/XLSX/PDF dan backup memakai dialog **Simpan file** native. Skema protokol Electron tetap `manka://` agar penyimpanan IndexedDB lama tetap pada origin yang sama.

Arsip paket dapat diperiksa manual:

```bash
dpkg-deb --info release/mabu_1.0.1_amd64.deb
dpkg-deb --contents release/mabu_1.0.1_amd64.deb
```

### Pindah data Android ↔ Linux

Semua build memakai skema database dan format backup yang sama:

1. Di perangkat asal buka **Pengaturan → Buat backup**, buat file `.mabu`, lalu simpan ke penyimpanan yang dapat dipindahkan.
2. Pindahkan file ke perangkat tujuan.
3. Buka **Pengaturan → Pulihkan backup**, pilih file, masukkan kata sandi, periksa ringkasan, lalu ketik `PULIHKAN`.
4. Setelah restore, aplikasi kembali ke dashboard dengan seluruh data dan kunci enkripsi dari backup.

File backup lama `.manka` juga dapat dipulihkan. Backup memuat kunci enkripsi profil toko. Simpan file dan kata sandinya di tempat aman; siapa pun yang memilikinya dapat membaca seluruh data.

## Aturan Finansial

Semua nominal disimpan sebagai **integer Rupiah**; tidak ada floating point untuk uang. Rumus terpusat di `src/core/calculations/financialCalculations.ts` dan dipakai oleh dashboard, laporan, serta ekspor.

- **Omzet** = harga jual item × kuantitas pada pesanan berstatus pendapatan.
- **Penjualan bersih** = omzet − diskon penjual − refund selesai (refund dihitung satu kali).
- **Diskon marketplace tidak mengurangi pendapatan penjual**; nilainya hanya informasi.
- **HPP** memakai HPP produk manual dan disimpan sebagai snapshot pada item pesanan saat pesanan dibuat/diimpor, sehingga perubahan HPP produk tidak mengubah laba pesanan lama.
- **Laba kotor** = penjualan bersih − HPP terjual.
- **Laba operasional** = laba kotor − biaya operasional.
- **Laba per produk** = penjualan bersih produk − HPP produk; diskon penjual dan refund level pesanan dialokasikan proporsional terhadap omzet item.
- **Settlement adalah arus kas**, bukan pendapatan; tidak menambah omzet. Settlement diterima wajib memiliki rekening tujuan dan mencatat kas masuk sebesar `total_payout`. Potongan dan refund yang sudah termasuk dalam pencairan tidak membuat kas keluar tambahan.
- **Saldo kas** = saldo awal rekening + seluruh mutasi kas masuk − mutasi kas keluar. Biaya operasional hanya mengurangi saldo bila ditandai sudah dibayar dengan rekening sumber dana. Refund selesai tanpa settlement mencatat kas keluar bila rekening diisi.
- **Transfer** membuat dua mutasi sekaligus (kas keluar asal dan kas masuk tujuan). **Rekonsiliasi** membandingkan saldo rekening dengan saldo buku; selisih dapat dibukukan sebagai penyesuaian kas. Penyesuaian/transfer tidak memengaruhi omzet atau laba.
- Pesanan `cancelled`, `returned`, dan `refunded` tidak dihitung sebagai penjualan.
- Biaya bersama (tanpa toko) hanya muncul pada total semua toko dan tidak dialokasikan ke toko tertentu.
- Baris kas lama bersumber `advertising_expense` tetap dapat ditampilkan di buku besar untuk kompatibilitas data, tanpa fitur iklan aktif.

## Import Marketplace

Halaman: **Pesanan → Import**, **Keuangan → Settlement → Import laporan**, dan **Lainnya → Template import**. Format CSV atau XLSX, maksimal 12 MB. Seluruh pemrosesan terjadi di perangkat; tidak ada pengambilan data otomatis dari marketplace.

### Import pesanan

Kolom yang dikenali (header fleksibel, dapat dipetakan manual):

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Nomor pesanan | Ya | Dikelompokkan per nomor + toko |
| Tanggal pesanan | Ya | Format ISO atau format tanggal Indonesia |
| Status | Ya | Dipetakan ke status internal |
| Nama produk / SKU | Minimal salah satu | Untuk mencocokkan produk |
| Kuantitas | Ya | Bilangan bulat > 0 |
| Harga satuan | Ya | Rupiah |
| HPP | Tidak | Bila kosong memakai HPP produk |
| Diskon penjual / marketplace | Tidak | Rupiah |
| Ongkir dibayar pembeli | Tidak | Rupiah |
| Nilai refund / jumlah refund | Tidak | Refund selesai |
| Catatan | Tidak | Teks |

Kolom asing seperti kolom biaya marketplace dari file lama diabaikan dan tidak menghasilkan data biaya. Import ulang melewati pesanan yang sudah ada.

### Import settlement

| Kolom | Wajib | Keterangan |
| --- | --- | --- |
| Nomor settlement | Ya | Unik per toko |
| Tanggal settlement | Ya | Format ISO atau format tanggal Indonesia |
| Total penjualan | Tidak | Default `total pencairan + total potongan` |
| Total potongan | Tidak | Default 0 |
| Total pencairan | Ya | Rupiah, dicatat sebagai kas masuk |
| Status | Tidak | Default `diterima`; nilai dikenali diterima/pending |
| Catatan | Tidak | Teks |

Settlement berstatus **diterima** wajib memiliki rekening tujuan dan langsung memposting kas masuk sebesar total pencairan. Settlement pending tidak memposting kas. Peringatan ditampilkan bila `penjualan − potongan ≠ pencairan`.

### Alur dan perilaku

1. Pilih toko (dan rekening tujuan untuk settlement), lalu file.
2. Petakan kolom — auto-deteksi atau pakai template tersimpan.
3. Pratinjau: baris siap, duplikat, dan baris bermasalah ditampilkan terpisah.
4. Eksekusi seluruh baris valid dalam satu transaksi database.
5. Lihat ringkasan hasil dan detail error per baris.

- Baris pesanan dengan nomor sama digabung menjadi satu pesanan (multi-item).
- Data yang sudah ada dilewati, sehingga import ulang tidak menggandakan data.
- Baris gagal tidak membatalkan baris valid; detail error disimpan di riwayat import.
- Nominal dan tanggal divalidasi sebelum penulisan.
- Template pemetaan dikelola di **Lainnya → Template import** (`#/imports/templates`) atau disimpan langsung dari wizard import. Template menyimpan nama kolom per marketplace + jenis import, bukan data transaksi, dan ikut serta dalam backup terenkripsi. Hanya jenis `orders` dan `settlements` yang aktif; template lama `fees` diabaikan saat daftar/dibuka tetapi tetap tersimpan di database.

## Backup & Restore

Halaman: **Pengaturan**.

- Backup menghasilkan file `mabu-backup-<tanggal>.mabu` berisi seluruh tabel data aktif (pengaturan, rekening & mutasi kas, transfer, rekonsiliasi, toko, produk, riwayat HPP/harga, pesanan, item, biaya operasional, settlement, refund, template import, riwayat import, audit) **dan kunci enkripsi profil**.
- File adalah envelope JSON `format: "mabu-backup", version: 1` dengan PBKDF2-SHA-256 dan AES-GCM. Kata sandi minimal 8 karakter.
- Tabel fitur lama (`work_orders`, `work_order_stages`, `materials`, `product_bom_items`, `marketplace_fees`, `advertising_campaigns`, `advertising_expenses`) tidak ditulis ke backup baru.
- Restore menerima format baru `mabu-backup` maupun format lama `manka-backup` (file `.manka`). Tabel yang sudah dihapus/tidak dikenal dan kolom asing pada backup lama diabaikan; tabel aktif wajib ada dengan kolom sesuai versi skemanya. Backup dari versi skema yang lebih baru ditolak dengan pesan pembaruan aplikasi.
- Di browser file diunduh; di Android file ditulis ke Cache lalu dibagikan melalui Share sheet agar dapat disimpan keluar aplikasi.
- Restore selalu **inspeksi dulu**: file dan sandi divalidasi, versi skema diperiksa, ringkasan tabel ditampilkan. Pengguna harus mengetik `PULIHKAN` sebelum data diganti.
- Restore berjalan dalam satu transaksi: tabel aktif lama dihapus, data backup dimasukkan, kunci enkripsi perangkat diganti, lalu aplikasi kembali ke dashboard. Tabel legacy yang tidak termasuk tabel aktif tidak disentuh.

**Simpan file backup dan kata sandinya di tempat aman.** Siapa pun yang memiliki file dan sandi dapat membaca seluruh data, termasuk profil toko.

## Keamanan Profil Toko

- Password marketplace dan rekening bank dienkripsi AES-GCM 256 sebelum masuk database (`v1:iv:cipher`).
- Kunci dibuat acak di perangkat dan disimpan terpisah dari database melalui Capacitor Preferences (kunci penyimpanan `manka.encryption.key.v1` dipertahankan untuk kompatibilitas).
- Nilai sensitif tidak pernah dirender sampai pengguna menekan **Tampilkan** dan mengonfirmasi.
- Aksi tampil/salin dicatat di audit log **tanpa nilai sensitif**.
- Nilai sensitif tidak masuk URL, log konsol, laporan, atau ekspor.
- Restore backup memulihkan kunci enkripsi yang sesuai agar profil tetap dapat dibuka.

Catatan: ini melindungi data saat tersimpan, bukan dari perangkat yang sudah di-root atau malware dengan akses penuh. Untuk produksi, pertimbangkan enkripsi database native dan hardening perangkat.

## Struktur Proyek

```text
database/migrations/       Skema SQL dan migrasi berversi 1–5 (termasuk tabel legacy)
src/app/                   Bootstrap, router hash, layout, navigasi, registry halaman
src/components/ui/         Komponen UI, ikon, grafik, toast, filter
src/core/calculations/     Rumus finansial, kalkulasi pesanan, laba produk
src/core/crypto/           Enkripsi AES-GCM, backup envelope, secret store
src/core/theme.ts          Metadata, persistensi, dan siklus palet Glassmorphism
src/core/database/         Adapter SQLite web (sql.js) dan native (Capacitor)
src/core/repositories/     Akses tabel dan transaksi
src/core/services/         Logika aplikasi: toko, produk, pesanan, impor, backup, laporan
src/core/import-export/    Parser CSV/XLSX, ekspor laporan, penyimpanan file
src/modules/               Halaman per modul (dashboard, toko, produk, dst.)
src/styles/                CSS responsif dan token desain
src/styles/themes/         Gaya Glassmorphism dan token palet warna
tests/                     Test Vitest dengan database sql.js asli
android/                   Proyek Capacitor Android
electron/                  Proses utama Electron (protokol manka://, jendela, unduhan)
build/                     Ikon aplikasi untuk Electron, AppImage, dan paket .deb
public/                    Ikon web/PWA, manifest, dan aset brand Mabu
release/                   Hasil build AppImage dan paket .deb (tidak di-commit)
```

Routing memakai hash (`#/...`) agar kompatibel dengan WebView tanpa server. Rute statis seperti `#/orders/new` didaftarkan sebelum rute `:id`.

## Test

```bash
npm test
```

Mencakup 99 test pada 16 file: kalkulasi finansial dan laba produk, kalkulasi pesanan, tanggal/periode, parsing CSV, enkripsi dan kompatibilitas envelope backup, import pesanan dan settlement (validasi, duplikat, transaksi, template mapping termasuk penyembunyian template `fees` lama), backup/restore lintas versi skema dan kompatibilitas backup lama, kas/rekening (posting otomatis, transfer, rekonsiliasi), kesehatan data, normalisasi tautan navigasi hash, serta persistensi dan siklus palet Glassmorphism. Test memakai `sql.js` asli di Node melalui `tests/helpers/testContext.ts`, bukan mock database.

Pemeriksaan akhir yang disarankan:

```bash
npx tsc --noEmit
npm test
npm run build
npx cap sync android
npm run linux:build
npm run linux:deb
```

## Batasan yang Diketahui

- APK debug dapat dibangun dan diterbitkan; verifikasi runtime database SQLite native tetap terbatas pada emulator, belum perangkat fisik.
- Adapter web dan alur aplikasi diuji di Chromium; shell Electron dan AppImage diuji pada CachyOS x86_64.
- Build Linux menyediakan AppImage dan paket `.deb` x86_64; tidak ada paket pacman, penandatanganan GPG, atau build ARM. Paket `.deb` ditujukan Debian/Ubuntu dengan dependensi Electron yang tersedia di repositori distro.
- Backup memuat kunci enkripsi, sehingga keamanan file sepenuhnya bergantung pada kekuatan kata sandi backup.
- Aplikasi tidak menyediakan sinkronisasi antarperangkat; pindahkan data hanya melalui backup/restore.
- Tabel dan backup fitur lama dipertahankan hanya untuk kompatibilitas data. Tidak ada UI atau layanan aktif untuk produksi, Material/BOM, biaya marketplace, atau iklan.
- Database Android dan IndexedDB browser memakai nama legacy `manka` / `manka-local-database` agar data yang sudah ada tidak hilang; ini bukan branding yang terlihat pengguna.
