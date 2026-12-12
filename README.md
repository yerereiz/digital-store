# DigiMart - Website Katalog Produk Digital

Website statis responsif dengan halaman Home (`index.html`), Produk (`produk.html`), dan Contact Us (`contact.html`). Cocok untuk GitHub Pages, tanpa instalasi Node.js, database, atau backend.

## Sebelum dipublikasikan
1. Ubah nama brand `DigiMart` di tiga file HTML, beserta judul halaman jika perlu.
2. Buka `assets/products.js`. Edit nama, kategori (`Template`, `E-book`, `Desain`), harga (angka rupiah tanpa titik), deskripsi, dan ikon setiap produk.
3. Isi `links.lynk`, `links.shopee`, dan `links.tokopedia` dengan **URL HTTPS produk asli** masing-masing. Link kosong ditampilkan nonaktif agar tidak mengarahkan pembeli ke alamat yang salah. Jika suatu produk tidak dijual di salah satu platform, biarkan kosong.
4. Ubah `email` menjadi email bisnis Anda, dan `whatsapp` menjadi nomor format internasional (contoh `6281234567890`).
5. Sesuaikan teks dan kebijakan toko dengan produk sebenarnya. Enam produk dan harganya saat ini hanyalah **data demonstrasi**, bukan penawaran riil.

Contoh pengisian link dalam satu produk:
```js
links: {
  lynk: 'https://lynk.id/akun-anda/produk-anda',
  shopee: 'https://shopee.co.id/produk-anda',
  tokopedia: 'https://www.tokopedia.com/toko-anda/produk-anda'
}
```
URL di atas **hanya ilustrasi**, ganti dengan URL valid hasil salin dari halaman produk Anda.

## Jalankan lokal
Buka `index.html` di browser. Navigasi, filter, dan pencarian produk berjalan tanpa server.

## Publikasi ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `digital-store`.
2. Upload **isi folder** `digital-store` (file `index.html`, `produk.html`, `contact.html`, folder `assets`) ke root repository.
3. Commit perubahan.
4. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Setelah deployment berhasil, kunjungi alamat GitHub Pages yang ditampilkan di Settings > Pages (umumnya `https://USERNAME.github.io/digital-store/`).

## Catatan
- Tombol pembelian mengarahkan ke platform eksternal; transaksi dan pengiriman produk dilakukan oleh platform tujuan, bukan website ini.
- Form Contact Us memakai `mailto:` sehingga membuka aplikasi email pengunjung; tidak mengirim atau menyimpan pesan lewat server. Untuk pengiriman langsung dari website, perlu layanan formulir/backend terpisah.
- Jangan menaruh API key, password, atau data rahasia dalam file website statis.
