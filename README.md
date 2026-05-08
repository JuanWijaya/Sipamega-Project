# 🗂️ SIPAMEGA — Panduan Setup Lengkap

**Sistem e-Arsip Berbasis Web Desa Megaluh**

---

## 📋 Daftar Isi
1. [Persiapan Google Cloud Console](#1-persiapan-google-cloud-console)
2. [Setup Google Sheets](#2-setup-google-sheets)
3. [Setup Google Drive](#3-setup-google-drive)
4. [Setup Project Lokal](#4-setup-project-lokal)
5. [Isi File .env.local](#5-isi-file-envlocal)
6. [Deploy ke Vercel](#6-deploy-ke-vercel)
7. [Tambah/Ubah Password Admin](#7-tambahubah-password-admin)

---

## 1. Persiapan Google Cloud Console

### 1.1 Aktifkan API yang Diperlukan
1. Buka [Google Cloud Console](https://console.cloud.google.com)
2. Pilih project kamu (atau buat project baru)
3. Di menu kiri → **APIs & Services** → **Library**
4. Cari dan **Enable** dua API ini:
   - ✅ **Google Drive API**
   - ✅ **Google Sheets API**

### 1.2 Buat Service Account
1. Di menu kiri → **APIs & Services** → **Credentials**
2. Klik **+ CREATE CREDENTIALS** → pilih **Service Account**
3. Isi nama (contoh: `sipamega-service`) → klik **Create and Continue**
4. Di bagian Role, pilih **Editor** → klik **Continue** → klik **Done**

### 1.3 Download Key JSON
1. Klik service account yang baru dibuat
2. Tab **Keys** → **Add Key** → **Create new key** → pilih **JSON**
3. File JSON akan ter-download otomatis — **SIMPAN BAIK-BAIK, JANGAN SHARE!**

### 1.4 Catat Informasi Penting dari File JSON
Buka file JSON tersebut, catat dua nilai ini:
```json
{
  "client_email": "sipamega-service@nama-project.iam.gserviceaccount.com",  ← catat ini
  "private_key": "-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n"  ← catat ini
}
```

---

## 2. Setup Google Sheets

### 2.1 Buat Spreadsheet Baru
1. Buka [Google Sheets](https://sheets.google.com)
2. Buat spreadsheet baru
3. Rename sheet pertama menjadi **`Arsip`** (persis, dengan huruf A kapital)
4. Baris pertama akan otomatis diisi header oleh sistem saat pertama upload

### 2.2 Catat ID Spreadsheet
Dari URL spreadsheet:
```
https://docs.google.com/spreadsheets/d/[INI_ADALAH_ID_NYA]/edit
```
Contoh: `https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms/edit`
→ ID-nya adalah: `1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms`

### 2.3 Bagikan ke Service Account
1. Klik tombol **Share** (pojok kanan atas)
2. Masukkan email service account kamu (dari langkah 1.4)
   Contoh: `sipamega-service@nama-project.iam.gserviceaccount.com`
3. Pilih role **Editor**
4. Klik **Send**

---

## 3. Setup Google Drive

### 3.1 Buat Folder di Google Drive
1. Buka [Google Drive](https://drive.google.com)
2. Buat folder baru, beri nama misalnya: **SIPAMEGA Arsip Surat**

### 3.2 Catat ID Folder
Klik folder tersebut, lihat URL:
```
https://drive.google.com/drive/folders/[INI_ADALAH_ID_NYA]
```
Contoh: `https://drive.google.com/drive/folders/1ABC123XYZabc456DEF`
→ ID-nya adalah: `1ABC123XYZabc456DEF`

### 3.3 Bagikan Folder ke Service Account
1. Klik kanan folder → **Share**
2. Masukkan email service account
3. Pilih role **Editor**
4. Klik **Send**

---

## 4. Setup Project Lokal

### 4.1 Clone / Download Project
```bash
# Jika pakai git
git clone https://github.com/username/sipamega.git
cd sipamega

# Atau download ZIP dan extract, lalu buka folder di terminal
```

### 4.2 Install Dependencies
```bash
npm install
```

### 4.3 Buat File .env.local
```bash
cp .env.example .env.local
```
Lalu edit file `.env.local` — lihat bagian 5 di bawah.

---

## 5. Isi File .env.local

Buka file `.env.local` dan isi semua nilainya:

```env
# Kredensial admin — bisa lebih dari 1, pisah dengan koma
# Format: username:password
ADMIN_CREDENTIALS=admin:passwordRahasia123

# JWT Secret — ganti dengan string acak panjang (minimal 32 karakter)
JWT_SECRET=sipamega_2024_rahasia_token_desa_megaluh_jombang

# Email service account (dari file JSON yang didownload)
GOOGLE_SERVICE_ACCOUNT_EMAIL=sipamega-service@nama-project.iam.gserviceaccount.com

# Private key dari file JSON (PENTING: jaga agar \n tetap sebagai \n, bukan baris baru)
GOOGLE_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA...\n-----END RSA PRIVATE KEY-----\n"

# ID folder Google Drive
GOOGLE_DRIVE_FOLDER_ID=1ABC123XYZabc456DEF

# ID spreadsheet Google Sheets
GOOGLE_SHEETS_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
```

### ⚠️ Tips GOOGLE_PRIVATE_KEY
Saat copy private key dari file JSON:
- Buka file JSON dengan text editor (Notepad, VS Code, dll)
- Copy nilai `private_key` — termasuk `-----BEGIN RSA PRIVATE KEY-----` sampai `-----END RSA PRIVATE KEY-----`
- Paste ke `.env.local` dalam tanda kutip ganda `"..."`
- Pastikan `\n` tetap sebagai `\n` (dua karakter: backslash dan n), BUKAN enter/baris baru

### 4.4 Jalankan Lokal untuk Test
```bash
npm run dev
```
Buka browser → `http://localhost:3000`

---

## 6. Deploy ke Vercel

### 6.1 Push ke GitHub
```bash
git init  # jika belum
git add .
git commit -m "Initial SIPAMEGA"
git branch -M main
git remote add origin https://github.com/username/sipamega.git
git push -u origin main
```

### 6.2 Deploy di Vercel
1. Buka [vercel.com](https://vercel.com) → Login
2. Klik **Add New...** → **Project**
3. Import repository GitHub kamu
4. **PENTING: Tambahkan Environment Variables sebelum deploy!**

### 6.3 Tambahkan Environment Variables di Vercel
Di halaman setup project Vercel, scroll ke bagian **Environment Variables** dan tambahkan satu per satu:

| Name | Value |
|------|-------|
| `ADMIN_CREDENTIALS` | `admin:passwordRahasia123` |
| `JWT_SECRET` | `sipamega_2024_rahasia_token_...` |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | `sipamega-service@...iam.gserviceaccount.com` |
| `GOOGLE_PRIVATE_KEY` | `-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n` |
| `GOOGLE_DRIVE_FOLDER_ID` | `1ABC123XYZ...` |
| `GOOGLE_SHEETS_ID` | `1BxiMVs0XRA5...` |

> 💡 **Cara mudah input GOOGLE_PRIVATE_KEY di Vercel:**
> Vercel mendukung multiline. Kamu bisa paste private key langsung dari file JSON apa adanya.

### 6.4 Klik Deploy
Tunggu beberapa menit hingga selesai. Vercel akan memberikan URL seperti:
`https://sipamega.vercel.app`

---

## 7. Tambah/Ubah Password Admin

### Menambah Admin Baru
Edit environment variable `ADMIN_CREDENTIALS` di Vercel:
```
admin:password123,sekretaris:pass456,bendahara:pass789
```
Format: `username:password` dipisahkan koma.

### Mengubah Password
1. Buka **Vercel Dashboard** → project SIPAMEGA
2. Menu **Settings** → **Environment Variables**
3. Edit nilai `ADMIN_CREDENTIALS`
4. Klik **Save**
5. **Redeploy** project agar perubahan aktif:
   - Tab **Deployments** → klik titik tiga di deployment terbaru → **Redeploy**

---

## 🗂️ Struktur Kolom Google Sheets

Setelah surat pertama diunggah, Google Sheets akan memiliki kolom:

| Kolom | Isi |
|-------|-----|
| ID | ID unik otomatis |
| Jenis Dokumen | Surat Masuk / Surat Keluar / Data Induk |
| Kategori | Keuangan, Administrasi, dll |
| No. Dokumen | Nomor dokumen yang diisi admin |
| Kode | Kode dokumen (opsional) |
| Perihal | Perihal/judul dokumen |
| Dari / Kepada | Pengirim atau penerima |
| Tanggal Dokumen | Tanggal pada dokumen |
| Tanggal Upload | Waktu dokumen diunggah |
| Diunggah Oleh | Username yang upload |
| Nama File | Nama file asli |
| Link Google Drive | Link langsung ke file di GDrive ✅ |

---

## ❓ Troubleshooting

**Q: Muncul error "Google Service Account credentials tidak ditemukan"**
A: Periksa env variable `GOOGLE_SERVICE_ACCOUNT_EMAIL` dan `GOOGLE_PRIVATE_KEY` sudah diisi dengan benar di Vercel.

**Q: File berhasil upload tapi tidak muncul di Sheets**
A: Pastikan nama sheet adalah `Arsip` (huruf A kapital) dan service account sudah diberi akses Editor ke spreadsheet.

**Q: Upload gagal dengan error 403**
A: Pastikan Google Drive API dan Google Sheets API sudah diaktifkan di Google Cloud Console.

**Q: Login tidak bisa masuk**
A: Periksa format `ADMIN_CREDENTIALS` — pastikan format `username:password` tanpa spasi.

---

© 2024 SIPAMEGA — Pemerintah Desa Megaluh
