# Website Portofolio — Ilham Adjie Nugroho

Website portofolio responsif menggunakan HTML, CSS, dan JavaScript murni.

## Struktur
- `index.html` — struktur dan konten website
- `style.css` — desain, layout responsif, dan mode gelap
- `script.js` — menu mobile, theme toggle, dan animasi scroll
- `assets/cv-ilham.pdf` — CV untuk tombol unduh

## Menjalankan lokal
Buka `index.html` langsung di browser, atau jalankan server lokal dari folder ini:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Publikasi GitHub Pages
1. Buat repository baru di GitHub.
2. Upload semua file dan folder dari paket ini ke root repository.
3. Buka **Settings → Pages**.
4. Pada Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu proses publikasi, lalu buka URL GitHub Pages yang ditampilkan.

## Catatan
Avatar saat ini memakai inisial `IN` sebagai placeholder. Jika ingin memakai foto, letakkan foto di folder `assets` lalu ganti elemen `.avatar` pada `index.html` menjadi elemen gambar dan sesuaikan CSS-nya.
