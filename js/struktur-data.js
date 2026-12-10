// Seluruh struktur data dan algoritma aplikasi dalam satu file:
// record, array, searching, sorting, queue, stack.

// Satu kelas untuk satu baris tiap tabel.

class Buku {
  constructor(id, judul, penulis, kategori, total, stok) {
    this.id = id;
    this.judul = judul;
    this.penulis = penulis;
    this.kategori = kategori;
    this.total = total;
    this.stok = stok;
  }
}

class Anggota {
  constructor(id, kode, nama, tipe) {
    this.id = id;
    this.kode = kode;
    this.nama = nama;
    this.tipe = tipe;
  }
}

class Peminjaman {
  constructor(id, buku_id, anggota_id, tgl_pinjam, jatuh_tempo, tgl_kembali = null, denda = 0) {
    this.id = id;
    this.buku_id = buku_id;
    this.anggota_id = anggota_id;
    this.tgl_pinjam = tgl_pinjam;
    this.jatuh_tempo = jatuh_tempo;
    this.tgl_kembali = tgl_kembali;
    this.denda = denda;
  }
}

class Antrean {
  constructor(id, buku_id, anggota_id, waktu) {
    this.id = id;
    this.buku_id = buku_id;
    this.anggota_id = anggota_id;
    this.waktu = waktu;
  }
}

class Riwayat {
  constructor(id, ikon, judul, detail, waktu) {
    this.id = id;
    this.ikon = ikon;
    this.judul = judul;
    this.detail = detail;
    this.waktu = waktu;
  }
}

// Kelas record untuk tiap tabel.
const RECORD = { buku: Buku, anggota: Anggota, peminjaman: Peminjaman, antrean: Antrean, riwayat: Riwayat };

// Ubah objek biasa (hasil JSON) menjadi record tabel yang sesuai.
function jadiRecord(tabel, obj) {
  return Object.assign(Object.create(RECORD[tabel].prototype), obj);
}

// Daftar berbasis array yang bisa membesar sendiri.
// Array dasarnya berukuran tetap; bila penuh, dibuat array baru dua kali lebih besar
// lalu isi lama disalin satu per satu.
class DaftarArray {
  constructor(kapasitasAwal = 16) {
    this.maks = kapasitasAwal;
    this.data = new Array(kapasitasAwal).fill(null);
    this.n = 0; // jumlah elemen terisi
  }

  // Salinan bagian terisi (indeks 0..n-1).
  isi() {
    const hasil = [];
    for (let i = 0; i < this.n; i++) hasil.push(this.data[i]);
    return hasil;
  }

  ambil(i) { return i >= 0 && i < this.n ? this.data[i] : null; }

  // Perbesar array dua kali lipat.
  #perbesar() {
    const baru = new Array(this.maks * 2).fill(null);
    for (let i = 0; i < this.n; i++) baru[i] = this.data[i];
    this.data = baru;
    this.maks *= 2;
  }

  // Geser kanan, mulai dari belakang.
  sisip(pos, x) {
    if (pos < 0 || pos > this.n) return false;
    if (this.n === this.maks) this.#perbesar();
    for (let i = this.n; i > pos; i--) this.data[i] = this.data[i - 1];
    this.data[pos] = x;
    this.n += 1;
    return true;
  }

  // Tambah di akhir.
  tambah(x) { return this.sisip(this.n, x); }

  // Geser kiri, mulai dari posisi hapus.
  hapus(pos) {
    if (pos < 0 || pos >= this.n) return false;
    for (let i = pos; i < this.n - 1; i++) this.data[i] = this.data[i + 1];
    this.n -= 1;
    this.data[this.n] = null;
    return true;
  }
}

// Mengembalikan [indeks atau -1, jumlah langkah].

function sequentialSearch(data, target, kunci) {
  let langkah = 0;
  for (let i = 0; i < data.length; i++) {
    langkah += 1;
    if (kunci(data[i]) === target) return [i, langkah];
  }
  return [-1, langkah];
}

// Data wajib terurut menurut kunci.
function binarySearch(data, target, kunci) {
  let kiri = 0, kanan = data.length - 1, langkah = 0;
  while (kiri <= kanan) {
    langkah += 1;
    const tengah = Math.floor((kiri + kanan) / 2);
    const k = kunci(data[tengah]);
    if (k === target) return [tengah, langkah];
    else if (k < target) kiri = tengah + 1;
    else kanan = tengah - 1;
  }
  return [-1, langkah];
}

// Mengembalikan [jumlah perbandingan, jumlah tukar/geser].

function salahUrut(a, b, kunci, naik) {
  const ka = kunci(a), kb = kunci(b);
  return naik ? ka > kb : ka < kb;
}

// Versi flag: berhenti bila tak ada tukar.
function bubbleSort(data, kunci, naik = true) {
  const n = data.length;
  let banding = 0, tukar = 0;
  for (let i = 0; i < n - 1; i++) {
    let adaTukar = false;
    for (let j = 0; j < n - 1 - i; j++) {
      banding += 1;
      if (salahUrut(data[j], data[j + 1], kunci, naik)) {
        [data[j], data[j + 1]] = [data[j + 1], data[j]];
        tukar += 1;
        adaTukar = true;
      }
    }
    if (!adaTukar) break;
  }
  return [banding, tukar];
}

function selectionSort(data, kunci, naik = true) {
  const n = data.length;
  let banding = 0, tukar = 0;
  for (let i = 0; i < n - 1; i++) {
    let idx = i;
    for (let j = i + 1; j < n; j++) {
      banding += 1;
      if (salahUrut(data[idx], data[j], kunci, naik)) idx = j;
    }
    if (idx !== i) {
      [data[i], data[idx]] = [data[idx], data[i]];
      tukar += 1;
    }
  }
  return [banding, tukar];
}

// Stabil.
function insertionSort(data, kunci, naik = true) {
  let banding = 0, geser = 0;
  for (let i = 1; i < data.length; i++) {
    const k = data[i];
    let j = i - 1;
    while (j >= 0) {
      banding += 1;
      if (!salahUrut(data[j], k, kunci, naik)) break;
      data[j + 1] = data[j];
      geser += 1;
      j -= 1;
    }
    data[j + 1] = k;
  }
  return [banding, geser];
}

// ADT Queue (FIFO) untuk antrean buku yang stoknya habis. Disimpan di tabel antrean.
class Queue {
  constructor(db) { this.db = db; }

  enqueue(bukuId, anggotaId) {
    this.db.insert("antrean", bukuId, anggotaId, sekarang());
  }

  // Ambil & hapus antrean paling depan untuk buku tertentu.
  dequeue(bukuId) {
    const [pos] = sequentialSearch(this.db.baris("antrean"), bukuId, (a) => a.buku_id);
    if (pos === -1) return null;
    const depan = this.db.tabel.antrean.ambil(pos);
    this.db.tabel.antrean.hapus(pos);
    return depan;
  }

  sudahAntre(bukuId, anggotaId) {
    return sequentialSearch(this.db.baris("antrean"), `${bukuId}|${anggotaId}`,
      (a) => `${a.buku_id}|${a.anggota_id}`)[0] !== -1;
  }

  items() {
    return this.db.baris("antrean").map((q) => ({
      id: q.id,
      nama: this.db.cari("anggota", q.anggota_id).nama,
      judul: this.db.cari("buku", q.buku_id).judul,
    }));
  }
}

// ADT Stack (LIFO) untuk riwayat aktivitas. Disimpan di tabel riwayat.
class Stack {
  constructor(db) { this.db = db; }

  push(ikon, judul, detail, waktu = null) {
    this.db.insert("riwayat", ikon, judul, detail, waktu || sekarang());
  }

  pop() {
    const daftar = this.db.tabel.riwayat;
    const atas = daftar.ambil(daftar.n - 1);
    if (atas) daftar.hapus(daftar.n - 1);
    return atas;
  }

  teratas(n = 5) { return this.db.baris("riwayat").slice(-n).reverse(); }

  size() { return this.db.tabel.riwayat.n; }
}
