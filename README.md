# Portofolio Davis Purwo Aji

Website portofolio statis yang menampilkan profil profesional, riwayat pendidikan dan pengalaman, daftar proyek, keahlian, serta informasi kontak Davis Purwo Aji.

## Teknologi

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- jQuery
- Font Awesome

Tidak diperlukan instalasi dependency atau proses build karena aplikasi dijalankan langsung sebagai website statis.

## Struktur Folder

```text
Portofolio/
|-- index.html
|-- css/
|   `-- style.css
|-- img/
|   |-- am.png
|   |-- passfoto.png
|   |-- pmp.png
|   |-- sparkle.png
|   `-- sqd.png
|-- js/
|   `-- script.js
`-- README.md
```

## Menjalankan Secara Lokal

### Opsi 1: Membuka Langsung

Buka file `index.html` menggunakan browser.

### Opsi 2: Menggunakan VS Code Live Server

1. Instal ekstensi Live Server di Visual Studio Code.
2. Klik kanan `index.html`.
3. Pilih **Open with Live Server**.

### Opsi 3: Menggunakan Python

```powershell
python -m http.server 8080
```

Buka `http://localhost:8080` pada browser.

## Menjalankan dengan Docker

Jika sudah menambahkan `Dockerfile` dan `compose.yaml`, jalankan:

```powershell
docker compose up --build -d
```

Kemudian buka `http://localhost:8080`.

## Fitur

- Navigasi antar bagian profil, portofolio, dan kontak
- Informasi pendidikan dan pengalaman
- Kartu daftar proyek
- Tautan repository dan demo proyek
- Tautan GitHub, LinkedIn, Instagram, Facebook, X/Twitter, dan WhatsApp
- Tombol kembali ke atas
- Desain responsif

## Mengubah Konten

- Isi profil dan pengalaman: edit bagian `<section id="profile">` di `index.html`.
- Daftar proyek: edit bagian `<section id="portfolio">` di `index.html`.
- Informasi kontak: edit bagian `<section id="contuctUs">` di `index.html`.
- Foto profil dan logo: letakkan file pada folder `img/`.
- Warna, jarak, dan tampilan: edit `css/style.css`.
- Interaksi dan peringatan: edit `js/script.js`.

## Deployment

Website statis ini dapat dipublikasikan melalui:

- GitHub Pages
- Netlify
- Cloudflare Pages
- Nginx
- Apache

Untuk GitHub Pages, gunakan branch yang berisi `index.html` sebagai sumber publikasi melalui pengaturan **Pages** repository.

## Lisensi

Konten dan profil pada repository ini milik Davis Purwo Aji. Gunakan atau modifikasi dengan mempertimbangkan hak penggunaan aset gambar, logo, dan konten pihak ketiga yang ditautkan oleh proyek ini.
