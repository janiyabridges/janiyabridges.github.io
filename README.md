# Janiya Craft — Website & Portofolio

Situs statis (HTML/CSS/JS murni, tanpa build step) untuk Janiya Craft dan portofolio Fitri Handayani.

## Struktur
```
index.html            Halaman tunggal (beranda, koleksi, portofolio, tentang, cara pesan, kontak)
css/tokens.css        Warna, font, ukuran (sesuai Brand Blueprint)
css/base.css          Reset, tipografi, layout dasar
css/components.css    Komponen: header, hero, skeleton katalog, timeline, FAQ, footer
js/config.js          WhatsApp, nomor HP, Instagram, Facebook, email  <- EDIT DI SINI
js/main.js            Navigasi, tab katalog, tautan kontak
assets/img, icons     Gambar WebP teroptimasi, favicon, ikon PWA
404.html · site.webmanifest · robots.txt · sitemap.xml
scripts/configure.sh  Atur alamat situs sekali jalan
.github/workflows     Deploy otomatis ke GitHub Pages
```

## Tayang di GitHub Pages
1. **Atur alamat** (sekali saja), dari folder proyek:
   - Project site: `./scripts/configure.sh https://USERNAME.github.io/NAMA-REPO`
   - User site atau domain sendiri: `./scripts/configure.sh https://janiyacraft.com`
2. Cek `js/config.js` (tautan WhatsApp `https://wa.me/+62...`, nomor HP, Instagram, Facebook, email).
3. Buat repo di GitHub, lalu `git init && git add . && git commit -m "Situs Janiya Craft" && git branch -M main && git remote add origin <url-repo> && git push -u origin main`.
4. Di repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Setiap push ke `main` otomatis tayang lewat `.github/workflows/pages.yml`.
5. Domain sendiri: buat file `CNAME` berisi satu baris domain, atur DNS, lalu centang *Enforce HTTPS*.

Semua path aset relatif, jadi situs jalan di subfolder repo maupun di domain utama. `.nojekyll` menonaktifkan pemrosesan Jekyll agar deploy lebih cepat.

Pratinjau lokal: `python3 -m http.server` lalu buka http://localhost:8000
