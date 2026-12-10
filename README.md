# Sistem Peminjaman Buku Perpustakaan

Aplikasi web perpustakaan: katalog buku (cari, filter, urut, pagination), data anggota, peminjaman dan pengembalian dengan denda keterlambatan, serta dua struktur data: **Queue** untuk antrean buku yang stoknya habis dan **Stack** untuk riwayat aktivitas.

Aplikasi ini **situs statis (HTML, CSS, JavaScript)**, tanpa server dan tanpa instalasi, sehingga bisa langsung dibuka lewat **GitHub Pages**. Data disimpan di `localStorage` browser, jadi tetap ada setelah halaman ditutup atau dimuat ulang.

## Fitur

- Katalog buku: pencarian, filter kategori, pengurutan, dan pagination
- Tambah dan hapus buku, tambah anggota
- Peminjaman maksimal 3 buku per anggota, lama pinjam 7 hari, denda Rp1.000 per hari
- **Queue (FIFO)**: bila stok habis, peminjam masuk antrean; saat buku dikembalikan, orang pertama di antrean langsung mendapat buku itu
- **Stack (LIFO)**: riwayat aktivitas, dengan tombol *Pop teratas*
- Laporan ringkas dan pengingat jatuh tempo

## Cara membuka

**Lokal:** klik dua kali `index.html`.

**Di GitHub Pages:**
1. Upload semua isi folder ini ke repository GitHub (`index.html` harus berada di akar repository).
2. Buka **Settings → Pages**.
3. Pada *Build and deployment*, pilih **Source: Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1-2 menit. Alamatnya `https://<username>.github.io/<nama-repo>/`.

## Struktur data yang dipakai

Semua ada dalam satu file, `js/struktur-data.js`, dibagi per materi. Tidak ada `.sort()` bawaan untuk pengurutan data.

| Materi | Bagian di `struktur-data.js` | Dipakai untuk |
|---|---|---|
| Minggu 1: record | bagian `record` | `Buku`, `Anggota`, `Peminjaman`, `Antrean`, `Riwayat`: satu record untuk satu baris tabel |
| Minggu 2: array | bagian `array` | `DaftarArray`: tabel disimpan di array yang membesar dua kali lipat saat penuh; sisip dan hapus dengan menggeser elemen |
| Minggu 3: searching | bagian `searching` | `binarySearch` mencari baris menurut id (tabel selalu urut id); `sequentialSearch` mengecek pinjaman aktif, antrean, dan buku yang masih dipinjam |
| Minggu 4 dan 5: sorting | bagian `sorting` | `insertionSort` (stabil) mengurutkan katalog menurut judul, penulis, atau stok, serta daftar kategori, buku, dan anggota |
| Minggu 6: stack | bagian `stack` | `Stack` untuk riwayat aktivitas (push, pop) |
| Minggu 7: queue | bagian `queue` | `Queue` untuk antrean buku yang stoknya habis (enqueue, dequeue) |

## Struktur folder

```
perpustakaan/
├── index.html                  # kerangka halaman
├── css/
│   └── style.css
└── js/
    ├── config.js               # lama pinjam, denda, batas pinjam, urutan katalog
    ├── utils.js                # tanggal, status, pagination, pemformat tampilan
    ├── database.js             # penyimpanan localStorage + data contoh (seed)
    ├── struktur-data.js        # record, array, searching, sorting, queue, stack (satu file)
    ├── services/
    │   └── peminjaman.js       # logika buatPinjaman, dipakai bersama
    ├── actions/                # aksi data: buku, anggota, peminjaman, riwayat
    ├── views/                  # penyusun tampilan: katalog, transaksi, struktur, laporan, dialog
    ├── dashboard.js            # mengumpulkan data halaman utama
    └── app.js                  # titik masuk: menggambar halaman dan menangani interaksi
```

## Data

Tabel disimpan sebagai JSON di `localStorage` (kunci `perpustakaan-db-v1`): `buku`, `anggota`, `peminjaman`, `antrean` (Queue), dan `riwayat` (Stack). Data diisi contoh pada kunjungan pertama. Untuk mengembalikan ke data contoh, hapus data situs di browser (atau jalankan `localStorage.clear()` di konsol).
