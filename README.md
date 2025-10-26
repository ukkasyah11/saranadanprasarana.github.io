# Sistem Terpadu Sarana dan Prasarana SDIT Al-Madinah

## 📋 Deskripsi

Sistem manajemen sarana dan prasarana sekolah berbasis web untuk SDIT Al-Madinah. Aplikasi ini memungkinkan pengelolaan inventaris sarana dan prasarana sekolah dengan mudah dan efisien.

## ✨ Fitur Utama

### 🔐 Sistem Login
- Login untuk Admin (`admin` / `admin123`)
- Login untuk Guru (`guru` / `guru123`)
- Validasi kredensial dan session management

### 📊 Dashboard
- Statistik total ruangan, sarana, dan item
- Ringkasan kondisi sarana (Baik, Rusak Ringan, Rusak Berat)
- Navigasi menu utama

### ➕ Manajemen Sarana
- **Tambah Sarana Baru**:
  - Pilihan ruangan dari dropdown atau input manual
  - Berbagai jenis sarana (meja, kursi, komputer, dll.)
  - Status kondisi sarana
  - Jumlah dan keterangan
- **Lihat Daftar Sarana**:
  - Tabel lengkap dengan semua informasi
  - Filter berdasarkan ruangan dan kondisi
  - Fitur edit dan hapus data
- **Export Data**: Export ke file CSV

### 📈 Laporan
- Statistik kondisi sarana
- Laporan detail per ruangan
- Visualisasi data dengan card summary

## 🎨 Desain & UI

### Visual Features
- **Gradient Background**: Kombinasi warna hijau, biru, dan kuning
- **Icons**: Font Awesome 6.0.0 untuk semua ikon
- **Animations**: Fade-in dan slide-up effects
- **Responsive Design**: Mendukung desktop, tablet, dan mobile
- **Modern Cards**: Glass morphism dengan backdrop blur

### Color Scheme
- **Primary Green**: `#4CAF50` (header, buttons)
- **Secondary Blue**: `#2196F3` (text, menu buttons)
- **Accent Yellow**: `#FFEB3B` (cards, highlights)
- **Status Colors**:
  - Baik: Green (`#4CAF50`)
  - Rusak Ringan: Orange (`#FF9800`)
  - Rusak Berat: Red (`#f44336`)

## 🛠 Teknologi

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: LocalStorage untuk persistensi data
- **Icons**: Font Awesome 6.0.0
- **Responsive**: CSS Grid & Flexbox

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (full layout)
- **Tablet**: 481px - 768px (adjusted layout)
- **Mobile**: ≤ 480px (compact layout)

## 🚀 Cara Penggunaan

### Instalasi
1. Clone atau download file project
2. Buka `index.html` di browser
3. Tidak memerlukan server - berjalan langsung di browser

### Login
- **Admin**: username `admin`, password `admin123`
- **Guru**: username `guru`, password `guru123`

### Menambah Sarana
1. Login ke sistem
2. Pilih "Tambah Sarana" dari dashboard
3. Isi form:
   - Pilih ruangan atau ketik manual
   - Pilih jenis sarana atau ketik manual
   - Tentukan kondisi (Baik/Rusak Ringan/Rusak Berat)
   - Masukkan jumlah
   - Tambahkan keterangan (opsional)
4. Klik "Simpan"

### Melihat & Mengelola Data
1. Pilih "Lihat Sarana" dari dashboard
2. Gunakan filter untuk menyaring data
3. Edit atau hapus data dengan tombol aksi
4. Export data ke CSV jika diperlukan

### Melihat Laporan
1. Pilih "Laporan" dari dashboard
2. Lihat statistik kondisi sarana
3. Review detail per ruangan

## 📦 Struktur File

```
project/
├── index.html          # File HTML utama
├── styles.css          # Stylesheet utama
├── script.js           # JavaScript logic
└── README.md          # Dokumentasi
```

## 🎯 Fitur Khusus

### Auto-Save
- Data tersimpan otomatis ke LocalStorage
- Tidak kehilangan data saat refresh browser

### Demo Data
- Sistem menyediakan data contoh saat pertama kali dijalankan
- Memudahkan testing dan demo

### Keyboard Shortcuts
- **Enter**: Login (di halaman login)
- **Escape**: Kembali ke dashboard (dari section lain)

### Form Validation
- Validasi field wajib
- Validasi jumlah minimal 1
- Konfirmasi sebelum hapus data

## 🔧 Kustomisasi

### Menambah Ruangan Baru
Edit array option dalam `index.html` di section `<select id="ruangan">`.

### Menambah Jenis Sarana
Edit array option dalam `index.html` di section `<select id="sarana">`.

### Mengubah Kredensial Login
Edit fungsi `login()` di `script.js` untuk mengubah username/password.

## 📊 Data Structure

```javascript
{
  ruangan: "string",      // Nama ruangan
  sarana: "string",       // Jenis sarana
  kondisi: "string",      // Baik/Rusak Ringan/Rusak Berat
  jumlah: number,         // Jumlah item
  keterangan: "string",   // Keterangan tambahan
  tanggal: "string",      // Tanggal input (DD/MM/YYYY)
  user: "string"          // User yang menginput
}
```

## 🌟 Best Practices

### Performance
- Lazy loading untuk section yang tidak aktif
- Efficient DOM manipulation
- Minimal external dependencies

### User Experience
- Loading states dan feedback
- Confirmasi untuk aksi destructive
- Responsive design untuk semua device

### Data Management
- Local storage dengan JSON serialization
- Data validation dan sanitization
- Export functionality untuk backup

## 🛡 Keamanan

- Client-side authentication (untuk demo)
- Input validation dan sanitization
- No sensitive data exposure

## 📝 Changelog

### Version 1.0.0
- ✅ Sistem login multi-user
- ✅ Dashboard dengan statistik
- ✅ CRUD operations untuk sarana
- ✅ Filter dan search functionality
- ✅ Export data ke CSV
- ✅ Responsive design
- ✅ Local storage persistence
- ✅ Form validation
- ✅ Modern UI dengan animations

## 🤝 Kontribusi

Untuk pengembangan lebih lanjut:
1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

## 📞 Dukungan

Untuk pertanyaan atau dukungan teknis, silakan buat issue di repository ini.

---

**© 2025 SDIT Al-Madinah - Sistem Manajemen Sarana Prasarana**
