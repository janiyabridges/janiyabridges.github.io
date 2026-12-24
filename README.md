# Janiya Craft

Website toko dan portofolio untuk **Janiya Craft**, usaha kerajinan tangan milik Fitri Handayani.
*Dirangkai dengan hati, dibuat untukmu.*

Situs statis dengan HTML, CSS, dan JavaScript murni. Tanpa framework dan tanpa proses build.

## Fitur

- Galeri buket dengan tab lini produk dan filter jenis
- Tombol tanya harga yang membuka WhatsApp dengan nama dan kode produk
- Alur pemesanan, pertanyaan umum, dan kontak
- Halaman profil (`tentang.html`)
- Responsif; hero muat dalam satu layar ponsel
- Foto produk dua ukuran dan dimuat saat dibutuhkan
- Animasi dimatikan bila pengguna memilih mengurangi gerakan

## Menjalankan di komputer

```bash
python3 -m http.server
```

Buka http://localhost:8000.

## Struktur

```
index.html              Beranda, galeri, alur pesan, hubungi
tentang.html            Profil Fitri Handayani
404.html                Halaman tidak ditemukan
css/style.css           Seluruh gaya; warna dan ukuran ada di :root
js/config.js            WhatsApp, email, sapaan otomatis
js/products.js          Data katalog
js/main.js              Menu, galeri, filter, animasi
assets/                 Gambar WebP dan ikon
scripts/configure.sh    Mengatur alamat situs
.github/workflows/      Deploy ke GitHub Pages
```

## Mengubah isi

### Kontak

Ubah `js/config.js`. Nomor dan email juga tertulis di `index.html` dan `tentang.html` (data terstruktur dan tautan cadangan), jadi ganti di sana juga.

### Produk

Tambahkan satu baris di `js/products.js`:

```js
{"code": "BLM-36", "name": "Nama Produk", "cat": "bunga", "img": "nama-file", "desc": "Deskripsi singkat", "line": "BLM", "price": ""}
```

| Kolom | Isi |
|---|---|
| `cat` | `bunga`, `snack`, `uang`, `boneka`, atau `unik` |
| `line` | `BLM`, `CHR`, `STC`, `TNY`, `GFT`, atau `DIY` |
| `img` | Nama file foto tanpa `.webp` |
| `price` | Misalnya `Rp75.000`. Kosong berarti tombol "Tanya harga" |

Siapkan dua foto WebP dengan nama yang sama:

- `assets/img/products/nama-file.webp` (800×1000)
- `assets/img/products/sm/nama-file.webp` (400×500)

> Saat ini baru lini Bloom yang berisi produk. Pilihan filter, pesan WhatsApp, dan teks alternatif foto masih khusus buket. Sesuaikan `js/main.js` sebelum menambah produk lini lain.

## Tayang di GitHub Pages

1. Atur alamat situs:
   ```bash
   ./scripts/configure.sh https://USERNAME.github.io/NAMA-REPO
   # atau domain sendiri
   ./scripts/configure.sh https://janiyacraft.com
   ```
2. Push ke branch `main`.
3. Di repo, buka **Settings → Pages**, lalu pilih **Source: GitHub Actions**.
4. Untuk domain sendiri, isi domain di **Settings → Pages → Custom domain**, atur DNS, lalu aktifkan **Enforce HTTPS**.

Setiap push ke `main` akan tayang otomatis.
