# DigiMart V2 - Website Katalog Produk Digital

Website statis untuk GitHub Pages: Home, Produk, Contact Us. Tidak memerlukan backend.

## Yang baru di V2
- Setiap produk punya array `cta`, sehingga teks, link, dan jumlah tombol bebas.
- Setiap produk punya `image` untuk mengambil file gambar dari folder `assets/img/`.
- Bila gambar belum diunggah atau gagal dimuat, tampil ilustrasi warna/ikon bawaan.
- Gambar tampil otomatis berdasarkan nama file yang ditulis di `image`, **bukan** otomatis mendeteksi semua file dalam folder. Ini cocok untuk GitHub Pages tanpa server.

## Cara mengubah produk
Buka `assets/products.js`, lalu ubah salah satu objek produk. Contoh:

```javascript
{
  id: 1,
  name: 'Template Keuangan Bisnis',
  category: 'Template',
  price: 49000,
  description: 'Template spreadsheet untuk bisnis.',
  icon: '▤',
  tone: 'violet',
  image: 'assets/img/produk-1.jpg',
  cta: [
    {text: 'Beli di Lynk.id', url: 'https://lynk.id/akun-anda'},
    {text: 'Beli di Shopee', url: 'https://shopee.co.id/toko-anda'},
    {text: 'Tanya via WhatsApp', url: 'https://wa.me/6281234567890'}
  ]
}
```

URL di atas hanya contoh format. **Ganti dengan URL asli.** Link kosong otomatis menjadi tombol nonaktif. Anda boleh memakai satu, dua, tiga, atau lebih tombol per produk.

## Cara mengganti gambar
1. Siapkan gambar produk, idealnya persegi 800x800 piksel.
2. Masukkan ke folder `assets/img/`, misalnya `produk-1.jpg`.
3. Di `assets/products.js`, isi `image: 'assets/img/produk-1.jpg'`.
4. Upload/commit gambar dan perubahan JS ke GitHub. GitHub Pages akan memperbarui website.
5. Jika mengganti gambar dengan nama sama, refresh browser secara paksa jika gambar lama masih tersimpan di cache. Alternatif: ganti nama file dan perbarui `image`.

Untuk file PNG/WebP gunakan ekstensi yang sesuai. Perhatikan huruf besar-kecil nama file.

## Publikasi ke GitHub Pages
1. Ekstrak ZIP. Upload **isi folder `digital-store`** ke root repository GitHub.
2. Buka `Settings > Pages`, pilih `Deploy from a branch`, branch `main`, folder `/ (root)`, lalu Save.
3. Buka URL GitHub Pages setelah deployment selesai.

## Kontak
Edit `email` dan `whatsapp` pada `assets/products.js`. Form Contact Us menggunakan `mailto:` dan tidak menyimpan pesan.

## Catatan
Enam produk dan harga masih data demonstrasi. Link CTA kosong agar tidak mengarahkan pembeli ke alamat palsu. Jangan menyimpan informasi rahasia di website statis.

## Perbaikan CTA V3
Tombol sekarang menerima URL seperti `https://lynk.id/akun`, `http://contoh.com/produk`, atau `lynk.id/akun` (otomatis menjadi HTTPS). URL kosong tetap nonaktif.

**Penting:** Pastikan produk menggunakan properti `cta: [{text:'Beli Sekarang',url:'https://...'}]`, bukan `links: {lynk:'...'}` dari versi 1.

Setelah upload ulang, buka halaman Produk dan lakukan hard refresh (Ctrl+Shift+R). File JS produk sudah menggunakan parameter `?v=3` untuk membantu menghindari cache lama.
