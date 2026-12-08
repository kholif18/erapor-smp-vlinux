# e-Rapor SMP 2025.2 — Bundle Linux (Docker)

<p align="center">
  <img src="docs/images/01-login.png" width="720" alt="Halaman login e-Rapor SMP 2025.2" />
</p>

<p align="center">
  <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/Docker_Compose-V2-2496ED?logo=docker&logoColor=white" alt="Docker Compose V2" /></a>
  <img src="https://img.shields.io/badge/PHP-8.2-777BB4?logo=php&logoColor=white" alt="PHP 8.2" />
  <img src="https://img.shields.io/badge/PostgreSQL-14-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL 14" />
  <img src="https://img.shields.io/badge/CodeIgniter-4-EF4C34?logo=codeigniter&logoColor=white" alt="CodeIgniter 4" />
  <img src="https://img.shields.io/badge/e--Rapor_SMP-2025.2-blue" alt="Versi 2025.2" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License MIT" />
</p>

Port **Linux** dari installer resmi Windows
`Instaler e-Rapor SMP Versi 2025.2 X64.exe` (Inno Setup → CodeIgniter 4 + PHP 8.2 + PostgreSQL).

Aplikasi web asli (source ter-encode **ionCube**) dijalankan **apa adanya** di dalam container,
dengan **PostgreSQL 14** sebagai basis data — **tanpa Wine, tanpa Windows**.
Cukup clone → `./run.sh` → buka `http://localhost:8534`.

> 🆕 **Baru mengenal Docker?** Ikuti **[INSTALL.md](INSTALL.md)** — panduan
> langkah-demi-langkah dari nol (pasang Docker → unduh → jalankan → cek →
> sambungkan ke Ravaa eRapor Helper), ditulis untuk pengguna awam.

---

## Daftar Isi

- [Tangkapan Layar](#-tangkapan-layar)
- [Cara Menjalankan](#-cara-menjalankan)
- [Pemasangan untuk Pemula (INSTALL.md)](INSTALL.md)
- [Login](#-login)
- [Hubungkan dengan Ravaa eRapor Helper](#-hubungkan-dengan-ravaa-erapor-helper)
- [Fitur yang Sudah Diuji](#-fitur-yang-sudah-diuji)
- [Data Uji & Reset](#-data-uji--reset)
- [Arsitektur & Stack](#-arsitektur--stack)
- [Struktur Repository](#-struktur-repository)
- [Hasil Pengujian Stabilitas](#-hasil-pengujian-stabilitas)
- [Kecacatan Bawaan Aplikasi](#️-kecacatan-bawaan-aplikasi)
- [Pemecahan Masalah](#️-pemecahan-masalah)
- [Catatan Teknis](#-catatan-teknis)
- [Lisensi & Atribusi](#-lisensi--atribusi)

---

## 🖼️ Tangkapan Layar

Login & autentikasi:

| | |
|:---:|:---:|
| ![Login](docs/images/01-login.png) | ![Login sukses](docs/images/02-login-sukses.png) |
| *Halaman login* | *Notifikasi "Login Sukses"* |

Dashboard admin & pengaturan logo sekolah:

| | |
|:---:|:---:|
| ![Dashboard](docs/images/03-dashboard.png) | ![Upload logo](docs/images/04-upload-logo.png) |
| *Dashboard admin* | *Halaman upload logo & tanda tangan* |

Alur generate rapor — pilih kelas → daftar siswa → notifikasi sukses:

| | |
|:---:|:---:|
| ![Pilih kelas](docs/images/05-generate-rapor.png) | ![Daftar siswa](docs/images/06-daftar-siswa.png) |
| *Halaman Cetak Nilai Rapor* | *Daftar siswa siap digenerate* |

<p align="center">
  <img src="docs/images/07-generate-sukses.png" width="720" alt="Notifikasi sukses generate rapor" />
</p>
<p align="center"><b>Notifikasi sukses:</b> "Proses Cetak Nilai Rapor Selesai"</p>

Hasil akhir — PDF rapor per siswa:

<p align="center">
  <img src="docs/images/08-hasil-pdf.png" width="420" alt="Contoh halaman PDF rapor" />
</p>
<p align="center"><b>PDF rapor</b> (A4, tanda tangan & kop sekolah) — tersimpan di <code>public/pdf/&lt;semester&gt;/R_&lt;kelas&gt;/</code></p>

---

## 🚀 Cara Menjalankan

### Prasyarat

- **Docker** + **Docker Compose V2** (`docker compose version`)
- Port **8534** (web) dan **55575** (PostgreSQL) tidak dipakai aplikasi lain

### Langkah

```bash
git clone https://github.com/kholif18/erapor-smp-vlinux.git
cd erapor-smp-vlinux
./run.sh
```

Lalu buka **http://localhost:8534**

> ⏱️ **Import database pertama kali** (dump 7,4 MB) berjalan otomatis di latar belakang
> dan membutuhkan waktu **10–30 detik**. Bila halaman masih kosong, tunggu sebentar lalu muat ulang.

Atau secara manual:

```bash
docker compose up -d --build
# wajib: beri izin tulis ke folder upload/cache/pdf (Apache memakai user www-data)
find writable public -type d -exec chmod 777 {} +
```

### Menghentikan / Mematikan

```bash
docker compose down        # berhenti (data tetap tersimpan di volume)
docker compose down -v     # berhenti + HAPUS database (reset total)
docker compose logs -f     # pantau log
```

---

## 🔑 Login

| Field    | Akun Admin          | Akun Guru            |
|----------|---------------------|----------------------|
| Username | `administrator`     | `guru1`              |
| Password | `administrator`     | `guru123`            |

Pilih sekolah **SMP NEGERI 1 CONTOH**, semester **2025/2026 Ganjil** (`20251`), lalu **Masuk**.

---

## 🔌 Hubungkan dengan Ravaa eRapor Helper

[Ravaa eRapor Helper](https://github.com/kholif18/Ravaa-eRapor-Helper) adalah aplikasi
pendamping untuk mengelola data e-Rapor (murid, guru, kelas, wali kelas, tarik alamat Dapodik).

Helper **memakai database yang sama** dengan bundle ini — tidak ada impor/ekspor data.
Yang perlu diisi hanya **satu variabel** di file `.env` milik helper.

### Nilai `.env` helper

| Variabel | Nilai yang harus diisi |
|----------|------------------------|
| `ERAPOR_DSN` | `host=erapor-db port=55575 user=postgres password='rsp_2025*dev_rebornrapor#' dbname=dbraporkemdikbud25` |

Arti tiap bagian:

| Bagian | Keterangan |
|--------|------------|
| `host=erapor-db` | Nama **container** PostgreSQL bundle ini → container-to-container.<br>Ganti `host=127.0.0.1` bila helper dijalankan **di atas host** (bukan container). |
| `port=55575` | Port PostgreSQL (juga sudah dipublikasikan ke host). |
| `user` / `password` | Sama dengan `database.default.username` / `.password` di `.env` bundle ini (= `POSTGRES_USER` / `POSTGRES_PASSWORD`). |
| `dbname` | `dbraporkemdikbud25` — sama dengan `database.default.database` (= `POSTGRES_DB`). |

### Asal nilai — semuanya dari `.env` bundle ini

Bundle ini **tidak memerlukan `.env.example`** karena `.env`-nya sendiri sudah ikut
di-repo, dan `docker-compose.yml` membaca variabel `POSTGRES_*` dari file yang sama
(sehingga tidak ada lagi nilai yang duplikat/di-hardcode).

| Di `.env` eRapor | Dipakai helper sebagai |
|---|---|
| `database.default.database` **=** `POSTGRES_DB` | `dbname=dbraporkemdikbud25` |
| `database.default.username` **=** `POSTGRES_USER` | `user=postgres` |
| `database.default.password` **=** `POSTGRES_PASSWORD` | `password='…'` |
| `database.default.port` | `port=55575` |
| *(tidak ada di `.env` — ini **nama container**)* | `host=erapor-db` |

> ⚠️ `host=` **bukan nama database**. `host=erapor-db` adalah nama *container*
> PostgreSQL; nama database ditulis di `dbname=`.

### Langkah

1. Jalankan bundle ini dulu — selesai bila `http://localhost:8534` bisa dibuka:

   ```bash
   ./run.sh
   ```

2. Bundle ini membuat jaringan Docker bernama **`erapor`**. Cek:

   ```bash
   docker network ls | grep erapor     # harus muncul: erapor
   ```

3. Di folder **Ravaa eRapor Helper**:

   ```bash
   cp .env.example .env                # bila belum ada
   # edit .env -> isi ERAPOR_DSN seperti tabel di atas
   docker compose up -d --build
   ```

   `docker-compose.yml` helper sudah memakai jaringan eksternal `erapor`,
   jadi container-nya **otomatis** bisa menjangkau `erapor-db`.

4. Buka **http://localhost:8777**.
   Bila dropdown **Sekolah** dan **Semester** terisi
   (bukan *"Memuat data sekolah..."*), koneksi sudah berhasil —
   langsung bisa login dengan akun e-Rapor.

### Catatan

- Kedua aplikasi berjalan bersamaan: **e-Rapor di `8534`**, **Helper di `8777`**.
- Database **Dapodik** tidak disertakan bundle ini → fitur *Tarik Alamat Dapodik*
  di helper tidak aktif (opsional; isi `DAPODIK_DSN` bila Anda punya database Dapodik).
- Port eRapor juga terbuka di host (`55575`), sehingga alternatif koneksi dari
  mana saja: `host=<IP_SERVER> port=55575`.
- Detail lengkap ada di bagian *Konfigurasi `.env`* README helper.

---

## ✅ Fitur yang Sudah Diuji

| # | Fitur | Status |
|---|-------|--------|
| 1 | Halaman login & autentikasi (Admin & Guru) | ✅ |
| 2 | Dashboard admin | ✅ |
| 3 | **Upload logo sekolah / tanda tangan** (`upload_logottd`) → `public/images/sekolah/` | ✅ |
| 4 | **Generate rapor per siswa** (`generate_rapor_merdeka25`) → PDF valid | ✅ |
| 5 | **Generate rapor per kelas** (`buat_rapor_merdeka25`) | ✅ |
| 6 | **Unduh PDF rapor** lewat browser | ✅ |
| 7 | Tabel nilai AJAX (`list_nilairapor`) | ✅ |
| 8 | Halaman backup/restore, ambildapo, koneksi DB | ✅ |
| 9 | Hak akses per peran (Admin vs Guru → `/aksesdibatasi`) | ✅ |

---

## 🧪 Data Uji & Reset

Bundle ini sudah **disemai data contoh** agar fitur rapor langsung bisa dicoba:

- 1 sekolah — `SMP NEGERI 1 CONTOH` (NPSN `20123456`)
- 1 kelas `VII-A`, 2 siswa, 3 mata pelajaran + nilai, tanggal rapor
- 2 akun: `administrator` (Admin) dan `guru1` (Guru, terhubung ke PTK uji)

**Reset total** kembali ke kondisi dump awal (tanpa data uji):

```bash
docker compose down -v     # hapus container + volume database
./run.sh                   # impor ulang dump
```

---

## 🏗️ Arsitektur & Stack

```
┌──────────────────────────────────────────────────────────┐
│  Browser → http://localhost:8534                         │
└───────────────────────────┬──────────────────────────────┘
                            │
        ┌───────────────────┴─────────────────────┐
        │  erapor-web  (php:8.2-apache)           │  ← network_mode: service:db
        │  • Apache :8534  • ionCube Loader v15   │
        │  • ekstensi: pdo_pgsql, gd, intl, curl, │
        │    exif, zip, bcmath, mbstring, xml     │
        └───────────────────┬─────────────────────┘
                            │  localhost:55575 (satu stack jaringan)
        ┌───────────────────┴─────────────────────┐
        │  erapor-db  (postgres:14-alpine)        │
        │  • db: dbraporkemdikbud25               │
        │  • volume: pgdata (bertahan saat restart)│
        │  • impor otomatis db-init/*.sql         │
        └─────────────────────────────────────────┘
```

| Komponen | Versi / Teknologi |
|----------|-------------------|
| Runtime web | PHP **8.2** + Apache (image resmi `php:8.2-apache`) |
| Framework | CodeIgniter **4** (source **ionCube-encoded**) |
| Basis data | PostgreSQL **14** (Alpine) |
| Dekoder | ionCube Loader **v15** untuk PHP 8.2 |
| Orkestrasi | Docker Compose **V2** |
| Batas PHP | upload 64M, memori 1G, `max_execution_time` 300, zona `Asia/Jakarta` |

---

## 📁 Struktur Repository

| Path | Fungsi |
|------|--------|
| `app/` | Aplikasi CodeIgniter 4 (source **ionCube-encoded**, tidak bisa diedit) |
| `public/` | Document root — aset, upload, gambar, PDF hasil generate |
| `public/file_panduan/` | Panduan pengguna (PDF resmi) |
| `writable/` | Cache, log, sesi CodeIgniter |
| `db-init/` | Dump PostgreSQL — diimpor otomatis saat pertama `up` |
| `vendor/` | Dependensi Composer (sudah dibundel, tanpa perlu `composer install`) |
| `docs/images/` | Tangkapan layar untuk README ini |
| `Dockerfile` | PHP 8.2 + Apache + ionCube + ekstensi + pengaturan php.ini |
| `docker-compose.yml` | Service `db` (PostgreSQL 14) + `web` (berbagi jaringan dengan `db`) |
| `run.sh` | Script satu perintah: build → start → fix permission |
| `.env` | Konfigurasi CodeIgniter (baseURL, kredensial DB, environment) |

---

## 📊 Hasil Pengujian Stabilitas

Diuji pada **2026-12-08**, mode `CI_ENVIRONMENT = production`:

- Kontainer `erapor-db` + `erapor-web`: **running**, `RestartCount=0`, log web tanpa error.
- Siklus `docker compose down && up -d`: normal — **data (DB + PDF + upload) bertahan**.
- `./run.sh`: jalan penuh (build + permission + start).
- **Sweep halaman (role Admin): 58 halaman OK**, 41 redirect peran wajar ke `/aksesdibatasi`.
- **Sweep halaman (role Guru): 31 halaman OK** (dari 35 route).
- Fitur inti teruji di mode production: login, dashboard, upload logo, generate rapor (PDF valid), unduh PDF, login Guru.
- Error aplikasi tetap tercatat di `writable/logs/log-YYYY-MM-DD.log` meski mode production.

---

## ⚠️ Kecacatan Bawaan Aplikasi

> **Bukan bug port Linux.** Hasil diff **byte-to-byte** `app/` vs ekstraksi installer Windows: **identik**.
> Kecacatan di bawah ini **juga ada di versi Windows aslinya**.

| Halaman / route | Gejala | Sebab |
|---|---|---|
| `leger_pts`, `cetak_ukk`, `cetak_skilpass`, `lapnilai_sumatif`, `nilai_rapor_pts` | 500 `Invalid file: output/pilih_kls*.php` | File view memang tidak disertakan di installer |
| `admin/update`, `admin/update/start\|progress\|check` | 404 | Controller `Admin.php` tidak disertakan |
| `input_kelulusan`, `deskripsi_ptsterkirim`, `nilai_ptsterkirim`, `input_dplguruk13` | 404 `method is not found` | Method tidak ada di controller (encoded) |
| `/pengembangan` **tanpa login** | 500 `Undefined variable $proff` | Halaman publik ini butuh data sesi login; setelah login normal (200) |

---

## 🛠️ Pemecahan Masalah

| Gejala | Penyebab | Solusi |
|--------|----------|--------|
| Upload gagal: `Could not move file ... Reason:` | Folder tujuan tak bisa ditulis Apache | `find writable public -type d -exec chmod 777 {} +` (atau jalankan ulang `./run.sh`) |
| Halaman kosong / error `Cache unable to write` | `writable/` tak bisa ditulis | `chmod -R 777 writable` |
| Halaman masih kosong saat baru `up` | Impor DB belum selesai | Tunggu 10–30 detik, muat ulang |
| Port sudah dipakai | Bentrok dengan aplikasi lain | Ubah `8534:8534` / `55575:55575` di `docker-compose.yml` |
| Ingin lihat detail error PHP | Mode production menyembunyikan error | Di `.env` ubah `CI_ENVIRONMENT = development`, lalu `docker compose restart web` |
| Database kacau / ingin mulai bersih | — | `docker compose down -v && ./run.sh` |
| Error 500 setelah clone baru | Izin file belum diperbaiki | Jalankan `./run.sh` (langkah `[2/3]` otomatis memperbaiki permission) |

---

## 📜 Catatan Teknis

- **IonCube Loader v15** (PHP 8.2) terpasang di container; source asli **tidak dapat dimodifikasi**,
  sehingga semua penyesuaian dilakukan di **level environment** (Docker / PHP / DB / permission).
- Folder yang bisa ditulis Apache **harus** permission-nya terbuka (`777`) —
  `run.sh` sudah melakukannya otomatis.
- `docker-compose.yml` memakai `network_mode: "service:db"` agar aplikasi dapat menghubungi
  PostgreSQL lewat `localhost:55575` — persis seperti konfigurasi installer Windows-nya.
- Kredensial database di bawah ini **hanya untuk bundle lokal / pengembangan** —
  jangan dipakai di produksi publik.

  | Item     | Nilai |
  |----------|-------|
  | Host     | `127.0.0.1` port `55575` (hanya di jaringan container) |
  | Database | `dbraporkemdikbud25` |
  | User     | `postgres` |
  | Password | `rsp_2025*dev_rebornrapor#` |

- Log kontainer: `docker compose logs -f web`.

---

## 📄 Lisensi & Atribusi

- **Aplikasi e-Rapor SMP 2025.2** — Direktorat Jenderal Pendidikan Dasar dan Menengah,
  Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Republik Indonesia.
  Seluruh hak cipta tetap milik penerbit resmi.
- **Kode pendukung** (CodeIgniter 4, komponen MIT) mengikuti lisensi [MIT](LICENSE) —
  lihat berkas `LICENSE`.

Repository ini **hanya bundel runtime Linux/Docker** untuk memudahkan pemasangan
aplikasi resmi tersebut di sistem Linux; tidak mengubah perilaku aplikasi.
