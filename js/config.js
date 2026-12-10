// Pengaturan aplikasi.
const LAMA_PINJAM = 7;        // hari
const DENDA_PER_HARI = 1000;  // rupiah
const MAKS_PINJAM = 3;        // buku per anggota
const PER_HALAMAN = 4;        // buku per halaman katalog
const KUNCI_PENYIMPANAN = "perpustakaan-db-v1";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli",
  "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// Urutan katalog: kolom + arah. Whitelist, hanya kunci ini yang diterima.
const URUTAN = {
  judul_asc: [["judul", 1]],
  judul_desc: [["judul", -1]],
  penulis_asc: [["penulis", 1]],
  stok_desc: [["stok", -1], ["judul", 1]],
  stok_asc: [["stok", 1], ["judul", 1]],
};
const URUTAN_LABEL = [["judul_asc", "Urutkan: Judul A-Z"], ["judul_desc", "Judul Z-A"],
  ["penulis_asc", "Penulis A-Z"], ["stok_desc", "Stok terbanyak"],
  ["stok_asc", "Stok tersedikit"]];
