# KINAYA — Kios Digital Masyarakat

Landing page statis untuk KINAYA, dibuat menggunakan HTML, CSS, dan JavaScript vanilla agar dapat dijalankan secara lokal maupun di GitHub Pages.

## Menjalankan secara lokal

Buka `index.html` di browser. Tidak ada proses instalasi atau build.

## Sebelum dipublikasikan

1. Buka `js/config.js` dan isi `whatsappNumber` dengan nomor bisnis terverifikasi dalam format internasional, hanya angka (contoh format: `6281234567890`).
2. Lengkapi harga, paket, ketentuan, durasi, dan informasi lain yang saat ini ditandai sebagai placeholder setelah detail bisnis ditetapkan.
3. Periksa kembali tampilan dan tautan pada perangkat ponsel dan desktop.

Jika nomor WhatsApp belum diisi, tombol konsultasi akan menuju informasi kontak di halaman dan tidak membuat tautan ke nomor palsu. Setelah nomor tersedia, tombol akan membuka WhatsApp dengan pesan sesuai layanan yang dipilih.

## Struktur

- `index.html` — struktur dan konten halaman.
- `css/style.css` — gaya visual responsif.
- `js/config.js` — konfigurasi kontak bisnis.
- `js/main.js` — navigasi mobile, tahun footer, dan tautan WhatsApp.
- `PROJECT_BRIEF.md` — sumber kebutuhan proyek.