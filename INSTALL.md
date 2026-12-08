# 📦 Panduan Pemasangan (INSTALL)

Panduan langkah-demi-langkah untuk **orang awam** — dari nol sampai e-Rapor SMP
2025.2 jalan di komputer Anda. Tidak perlu tahu pemrograman; cukup ikuti urutannya.

> **Ringkasan 4 langkah:**
> 1. Pasang Docker → 2. Unduh repo → 3. Jalankan `./run.sh` → 4. Buka `http://localhost:8534`

---

## Daftar Isi

- [1. Apa yang Anda Butuhkan](#1-apa-yang-anda-butuhkan)
- [2. Pasang Docker (Windows / macOS / Linux)](#2-pasang-docker-windows--macos--linux)
- [3. Unduh Aplikasi](#3-unduh-aplikasi)
- [4. Jalankan Aplikasi (Pertama Kali)](#4-jalankan-aplikasi-pertama-kali)
- [5. Cek Berhasil atau Tidak](#5-cek-berhasil-atau-tidak)
- [6. Berhentikan & Menjalankan Lagi](#6-berhentikan--menjalankan-lagi)
- [7. Menghubungkan Ravaa eRapor Helper](#7-menghubungkan-ravaa-erapor-helper)
- [8. Masalah Umum](#8-masalah-umum)
- [9. Menghapus / Reset Total](#9-menghapus--reset-total)
- [10. Pertanyaan yang Sering Ditanyakan](#10-pertanyaan-yang-sering-ditanyakan)

---

## 1. Apa yang Anda Butuhkan

| Kebutuhan | Keterangan |
|-----------|-----------|
| Komputer / server | Windows 10/11, macOS, atau Linux (Ubuntu/Debian/Alma/Rocky/Fedora) |
| RAM | Minimal **2 GB** (disarankan 4 GB) |
| Disk kosong | Minimal **5 GB** |
| Internet | Hanya saat **unduh** — setelah itu bisa offline |
| Akun admin | Windows/macOS: dibutuhkan saat memasang Docker |

> Tidak perlu memasang PHP, Apache, atau PostgreSQL — semuanya sudah dibundel
> di dalam container Docker.

---

## 2. Pasang Docker (Windows / macOS / Linux)

### Windows

1. Buka <https://www.docker.com/products/docker-desktop/> → **Download for Windows**.
2. Jalankan installer → ikuti default → **Restart komputer** bila diminta.
3. Setelah restart, buka Docker Desktop dan tunggu sampai ikon paus di pojok kanan
   bawah berubah jadi **animasi diam** (status *running*).

> Wajib: fitur **WSL 2** aktif (installer biasa mengaktifkannya otomatis).
> Bila diminta, aktifkan dulu *Virtual Machine Platform* lalu restart.

### macOS

1. Buka <https://www.docker.com/products/docker-desktop/> → **Download for Mac**.
2. Seret ikon Docker ke folder **Applications** → buka Docker Desktop.
3. Tunggu ikon paus di menu bar berhenti bergerak.

### Linux

```bash
# Ubuntu / Debian
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker "$USER"
newgrp docker          # supaya tidak perlu sudo

# AlmaLinux / RockyLinux / CentOS
sudo dnf -y install dnf-plugins-core
sudo dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
sudo dnf -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"
newgrp docker
```

### Cek Docker sudah siap

```bash
docker --version      # harus muncul versi, mis. Docker version 28.x
docker compose version   # harus muncul juga
```

Kalau `docker: command not found`, Docker belum terpasang atau terminal belum
di-restart.

---

## 3. Unduh Aplikasi

### Cara A — lewat git (disarankan)

```bash
git clone https://github.com/kholif18/erapor-smp-vlinux.git
cd erapor-smp-vlinux
```

> Belum punya `git`? Install dulu: Windows <https://git-scm.com/download/win>,
> Ubuntu `sudo apt install -y git`, macOS `xcode-select --install`.

### Cara B — unduh ZIP

1. Buka <https://github.com/kholif18/erapor-smp-vlinux>
2. Klik tombol **Code** → **Download ZIP**
3. Ekstrak, lalu masuk ke foldernya:

```bash
cd erapor-smp-vlinux-main
```

### Beri izin eksekusi (wajib)

```bash
chmod +x run.sh
```

---

## 4. Jalankan Aplikasi (Pertama Kali)

Cukup satu perintah:

```bash
./run.sh
```

Tunggu **3–10 menit** pada pemakaian pertama (mengunduh image + impor database).
Proses selesai ketika muncul kira-kira:

```
✅ Database siap: dbraporkemdikbud25
==================================================
  e-Rapor SMP 2025.2 siap digunakan
--------------------------------------------------
  URL   : http://localhost:8534
  Login : administrator / administrator
  Data  : SMP NEGERI 1 CONTOH, semester 2025/2026 Ganjil
==================================================
```

> **Jangan tutup terminal** selama aplikasi dipakai (atau jalankan ulang
> `./run.sh` setelah terminal ditutup).

Kalau perintah berhenti dengan tulisan `⏳ Database belum siap` — tunggu sebentar,
lalu jalankan lagi `./run.sh` sampai muncul `✅ Database siap`.

---

## 5. Cek Berhasil atau Tidak

1. Buka browser → **http://localhost:8534**
2. Login:

   | Field | Isi |
   |-------|-----|
   | Sekolah | **SMP NEGERI 1 CONTOH** |
   | Semester | **2025/2026 Ganjil** |
   | Username | `administrator` |
   | Password | `administrator` |

3. Jika masuk ke dashboard → **berhasil**.

### Cek dari terminal (opsional)

```bash
docker ps
# harus ada 2 container: erapor-web dan erapor-db, status Up

curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8534/
# harus angka 200
```

---

## 6. Berhentikan & Menjalankan Lagi

| Aksi | Perintah |
|------|----------|
| Berhenti (data **tetap tersimpan**) | `docker compose down` |
| Jalankan lagi | `./run.sh` |
| Lihat log | `docker logs -f erapor-web` |
| Matikan total | `docker compose down` lalu tutup terminal |

> ⚠️ **Salah kaprah umum:** `docker compose down -v` atau `docker volume rm` akan
> **menghapus seluruh data rapor**. Jangan dijalankan kalau tidak ingin reset total.

---

## 7. Menghubungkan Ravaa eRapor Helper

Setelah e-Rapor berjalan, sambungkan [Ravaa eRapor Helper](https://github.com/kholif18/Ravaa-eRapor-Helper)
(buka **dua folder terminal berbeda**):

**Terminal 1 — pastikan e-Rapor sudah jalan**

```bash
cd erapor-smp-vlinux
./run.sh
docker network ls | grep erapor     # harus muncul: erapor
```

**Terminal 2 — jalankan helper**

```bash
cd Ravaa-eRapor-Helper
cp .env.example .env                # sekali saja
# lalu edit .env, isi satu baris ini (lihat tabel di bawah)
docker compose up -d --build
```

Isi `.env` helper:

```env
ERAPOR_DSN=host=erapor-db port=55575 user=postgres password='rsp_2025*dev_rebornrapor#' dbname=dbraporkemdikbud25
```

| Bagian | Arti |
|--------|------|
| `host=erapor-db` | **nama container** database e-Rapor (bukan nama database!) |
| `port=55575` | port PostgreSQL |
| `password` | samakan dengan `database.default.password` di `.env` e-Rapor |
| `dbname` | nama database e-Rapor |

**Cek berhasil:** buka **http://localhost:8777** — bila dropdown **Sekolah** dan
**Semester** terisi (bukan *"Memuat data sekolah..."*), koneksi sudah sukses.

> Penjelasan lengkap ada di README bagian
> [Hubungkan dengan Ravaa eRapor Helper](README.md#-hubungkan-dengan-ravaa-erapor-helper)
> dan `INSTALL.md` repo helper.

---

## 8. Masalah Umum

### `./run.sh: Permission denied`

```bash
chmod +x run.sh
```

### `docker: command not found` / `Cannot connect to the Docker daemon`

- Docker belum terpasang, atau **Docker Desktop belum dibuka** (Windows/macOS).
- Linux: `sudo systemctl start docker`

### `port is already allocated` / port 8534 dipakai

Aplikasi lain memakai port itu. Ubah di `docker-compose.yml` baris
`- "8534:8534"` → `- "9534:8534"`, lalu `./run.sh` dan buka `http://localhost:9534`.

### `connection refused` saat pertama kali

Database belum selesai diimpor. Jalankan `./run.sh` lagi sampai muncul
`✅ Database siap`.

### Halaman error 500 / koneksi database gagal

```bash
docker ps                     # kedua container harus Up
docker logs --tail 50 erapor-db
docker logs --tail 50 erapor-web
```

### Lupa akun login

Default selalu: `administrator` / `administrator`, sekolah
**SMP NEGERI 1 CONTOH**, semester **2025/2026 Ganjil**.

### Helper: dropdown "Memuat data sekolah..." tidak terisi

`ERAPOR_DSN` belum benar atau e-Rapor belum jalan. Cek:

```bash
docker exec ravaa-erapor-helper python -c "import socket;print(socket.gethostbyname('erapor-db'))"
```

Bila error `Name or service not known` → container helper belum masuk jaringan
`erapor`; jalankan `docker compose up -d --build` ulang di folder helper.

### Mengubah password database

1. Ubah `database.default.password` **dan** `POSTGRES_PASSWORD` di `.env` eRapor
   (keduanya harus sama).
2. Ubah `password=` di `.env` helper.
3. Jalankan ulang: `docker compose up -d` (e-Rapor) dan
   `docker compose up -d` (helper).

---

## 9. Menghapus / Reset Total

> ⚠️ **Semua data rapor akan hilang permanen.** Backup dulu bila perlu:
> `docker exec erapor-db pg_dump -U postgres -Fc dbraporkemdikbud25 > backup.dump`

```bash
docker compose down -v        # container + database (volume) ikut terhapus
```

Untuk menghapus juga file sisa:

```bash
cd ..
rm -rf erapor-smp-vlinux
```

---

## 10. Pertanyaan yang Sering Ditanyakan

**Q: Data saya tersimpan di mana?**
A: Di Docker *volume* bernama `erapor-web_pgdata`. Aman selama Anda tidak
menjalankan `docker compose down -v` atau `docker volume rm`.

**Q: Harus online terus?**
A: Tidak. Online hanya saat unduh image pertama kali.

**Q: Bisa jalan di server (tanpa layar)?**
A: Bisa — jalankan langkah yang sama, lalu akses dari komputer lain memakai
`http://IP_SERVER:8534`.

**Q: Kenapa ada 2 container?**
A: `erapor-db` = database (PostgreSQL 14), `erapor-web` = aplikasi
(Apache + PHP 8.2 + CodeIgniter 4). Sengaja dipisah agar data aman saat aplikasi
di-update.

**Q: Aman tidak aplikasinya?**
A: Ini porting/aplikasi resmi dari bundle Windows e-Rapor SMP 2025.2 —
ionCube, dompdf, dan ekstensi PHP asli semuanya ikut terpasang.

---

## 📄 Lisensi & Atribusi

Lihat bagian [Lisensi & Atribusi](README.md#-lisensi--atribusi) di README.
