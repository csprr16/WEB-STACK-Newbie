# Website RSU Muhammadiyah Rogojampi

Website uji coba WEB-STACK RSU Muhammadiyah Rogojampi dengan desain modern dan database lokal yang lengkap.

<img width="1366" height="685" alt="image" src="https://github.com/user-attachments/assets/efaf8d71-47b0-4f6d-ad55-cac069d1eb40" />


## 🏥 Fitur Website

### Frontend Features
- **Desain Modern & Responsive**: Menggunakan CSS modern dengan glassmorphism dan animasi yang smooth
- **Navigation yang Intuitif**: Menu navigasi yang mudah digunakan dengan scroll yang halus
- **Hero Section**: Tampilan utama yang menarik dengan statistik rumah sakit
- **Layanan Unggulan**: Showcase layanan medis yang tersedia
- **Tim Dokter**: Profil dokter-dokter spesialis
- **Jadwal Praktek**: Jadwal praktek dokter dengan filter hari
- **Kontak & Lokasi**: Informasi lengkap kontak dan formulir pesan
- **Panel Admin**: Dashboard untuk mengelola konten website

### Backend Features (Database Lokal)
- **Database JavaScript**: Sistem database lokal menggunakan JavaScript objects
- **CRUD Operations**: Create, Read, Update, Delete untuk semua data
- **Data Persistence**: Data tersimpan selama sesi browser aktif
- **Real-time Updates**: Perubahan data langsung terlihat di website

## 📁 Struktur File

```
rsu-website/
├── index.html          # File HTML utama
├── styles.css          # File CSS untuk styling
├── script.js           # File JavaScript dengan database lokal
└── README.md           # Dokumentasi website
```

## 🚀 Cara Menggunakan

### Instalasi
1. Download semua file ke dalam satu folder
2. Buka file `index.html` di browser web
3. Website siap digunakan!

### Navigasi Website
1. **Beranda**: Halaman utama dengan informasi umum
2. **Layanan**: Daftar layanan medis yang tersedia
3. **Dokter**: Profil dokter-dokter spesialis
4. **Jadwal**: Jadwal praktek dokter (bisa difilter per hari)
5. **Kontak**: Informasi kontak dan formulir pesan
6. **Admin**: Panel administrasi untuk mengelola konten

### Panel Admin
- Klik tombol "Admin" di menu navigasi
- Kelola layanan, dokter, jadwal, dan pesan masuk
- Tambah, edit, atau hapus data sesuai kebutuhan

## 🎨 Desain & Teknologi

### Desain Features
- **Glassmorphism Effect**: Efek kaca transparan yang modern
- **Gradient Backgrounds**: Background gradien yang menarik
- **Smooth Animations**: Animasi hover dan scroll yang halus
- **Responsive Design**: Tampil sempurna di semua perangkat
- **Modern Typography**: Font Poppins untuk tampilan profesional

### Teknologi yang Digunakan
- **HTML5**: Struktur website yang semantik
- **CSS3**: Styling modern dengan flexbox dan grid
- **JavaScript ES6+**: Logika aplikasi dan database lokal
- **Font Awesome**: Icon library untuk ikon-ikon
- **Google Fonts**: Font Poppins untuk typography

## 💾 Database Lokal

### Struktur Data

#### Services (Layanan)
```javascript
{
    id: number,
    name: string,
    description: string,
    icon: string,
    price: string
}
```

#### Doctors (Dokter)
```javascript
{
    id: number,
    name: string,
    specialty: string,
    experience: string,
    education: string,
    phone: string
}
```

#### Schedules (Jadwal)
```javascript
{
    id: number,
    doctorId: number,
    doctorName: string,
    specialty: string,
    day: string,
    time: string,
    location: string
}
```

#### Messages (Pesan)
```javascript
{
    id: number,
    name: string,
    email: string,
    phone: string,
    subject: string,
    message: string,
    timestamp: string,
    status: string
}
```

## 🛠️ Cara Mengelola Data

### Menambah Data Baru
1. Masuk ke Panel Admin
2. Pilih tab yang sesuai (Layanan, Dokter, atau Jadwal)
3. Klik tombol "Tambah [Item]"
4. Isi formulir dan klik "Simpan"

### Mengedit Data
1. Di Panel Admin, cari item yang ingin diedit
2. Klik tombol "Edit"
3. Ubah data sesuai kebutuhan
4. Klik "Update"

### Menghapus Data
1. Di Panel Admin, cari item yang ingin dihapus
2. Klik tombol "Hapus"
3. Konfirmasi penghapusan

### Melihat Pesan Masuk
1. Masuk ke Panel Admin
2. Pilih tab "Pesan Masuk"
3. Lihat semua pesan dari pengunjung website

## 📱 Responsiveness

Website ini fully responsive dan akan tampil sempurna di:
- **Desktop**: 1200px ke atas
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Mobile Kecil**: Di bawah 480px

## 🎯 Browser Support

Website ini mendukung browser modern:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🔧 Customization

### Mengubah Warna
Edit variabel CSS di bagian `:root` pada file `styles.css`:
```css
:root {
    --primary-color: #00b4d8;    /* Warna utama */
    --secondary-color: #0077b6;  /* Warna sekunder */
    --accent-color: #90e0ef;     /* Warna aksen */
}
```

### Mengubah Font
Ganti import Google Fonts di bagian `<head>` pada `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=NamaFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

### Menambah Data Default
Edit array data di dalam class `HospitalDatabase` pada file `script.js`.

## 📊 Data Default

Website sudah dilengkapi dengan data default:
- **8 Layanan Medis**: IGD 24 Jam, Rawat Jalan, Rawat Inap, dll.
- **8 Dokter Spesialis**: Jantung, Penyakit Dalam, Kandungan, dll.
- **10 Jadwal Praktek**: Jadwal lengkap untuk semua dokter
- **Sistem Pesan**: Formulir kontak yang tersimpan di database lokal

## 🚨 Catatan Penting

### Keterbatasan Database Lokal
- Data hanya tersimpan selama sesi browser aktif
- Refresh halaman akan menghapus data yang ditambahkan
- Untuk data persisten, gunakan localStorage atau database server

### Keamanan
- Website ini tidak memiliki autentikasi admin
- Panel admin bisa diakses oleh siapa saja
- Untuk production, tambahkan sistem login

### Performance
- Semua data dimuat di memory browser
- Untuk data besar, pertimbangkan pagination
- Optimasi gambar untuk loading yang lebih cepat

## 🔄 Update & Maintenance

### Cara Update Data Default
1. Edit file `script.js`
2. Cari class `HospitalDatabase`
3. Ubah data di constructor sesuai kebutuhan
4. Refresh browser untuk melihat perubahan

### Backup Data
Untuk backup data yang telah diinput:
1. Buka Developer Console (F12)
2. Ketik: `console.log(JSON.stringify(db))`
3. Copy hasil output
4. Simpan ke file text

### Restore Data
1. Edit file `script.js`
2. Replace data default dengan data backup
3. Refresh browser

## 🎨 Customization Lanjutan

### Mengubah Logo
Replace URL SVG logo di file `index.html` dan `styles.css` dengan logo custom Anda.

### Menambah Section Baru
1. Tambah HTML section di `index.html`
2. Tambah styling di `styles.css`
3. Tambah navigation link dan JavaScript handler

### Mengubah Animasi
Edit keyframe animations di `styles.css` untuk customisasi animasi.

## 📞 Support & Contact

Untuk bantuan teknis atau customisasi lebih lanjut:
- **Developer**: AlandPutraY
- **Hospital Phone**: (0333) 631149
- **Address**: Jalan Diponegoro No.20, Dusun Sidomulyo, Gitik, Kec. Rogojampi, Kabupaten Banyuwangi, Jawa Timur 68462
- **Province**: East Java
- **Hours**: Open 24 hours
- **Website**: RSU Muhammadiyah Rogojampi

## 📜 License & Copyright

**Copyright © 2025 by AlandPutraY. All rights reserved.**

Website ini dibuat khusus untuk RSU Muhammadiyah Rogojampi dengan menggunakan teknologi web modern dan database lokal yang efisien.

## 🚀 Deployment

### Local Development
1. Download semua file
2. Buka `index.html` di browser
3. Mulai development

### Web Hosting
1. Upload semua file ke web hosting
2. Pastikan `index.html` sebagai file utama
3. Website siap online

### GitHub Pages
1. Upload ke GitHub repository
2. Enable GitHub Pages
3. Website otomatis online

## 🔍 SEO Optimization

Website sudah dioptimasi untuk SEO dengan:
- Semantic HTML structure
- Meta tags yang tepat
- Responsive design
- Fast loading time
- Clean URL structure

## ⚡ Performance Tips

1. **Optimasi Gambar**: Compress gambar untuk loading cepat
2. **Minify CSS/JS**: Untuk production, minify file CSS dan JS
3. **CDN**: Gunakan CDN untuk library eksternal
4. **Caching**: Set up browser caching untuk asset static

---

**Terima kasih telah menggunakan Website RSU Muhammadiyah Rogojampi!**


*Dibuat dengan ❤️ oleh AlandPutraY untuk pelayanan kesehatan yang lebih baik.*
