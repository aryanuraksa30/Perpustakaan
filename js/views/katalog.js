// Katalog buku: cari, filter, urut, dan pagination.

const COVER = ["cover-blue", "cover-cream", "cover-green", "cover-orange"];

// Ambil buku sesuai tampilan (q, kategori, urut, hal). Mengembalikan data untuk view.
function queryKatalog(view) {
  const q = view.q.trim().toLowerCase();
  let hasil = db.baris("buku").filter((b) =>
    (!q || [b.judul, b.penulis, b.kategori].some((x) => x.toLowerCase().includes(q))) &&
    (!view.kategori || b.kategori === view.kategori));

  // Urut dengan insertion sort buatan sendiri (stabil). Untuk dua kunci, urutkan kunci kedua
  // lebih dulu, lalu kunci utama; karena stabil, hasilnya urut menurut kunci utama lalu kedua.
  const aturan = URUTAN[view.urut] || URUTAN.judul_asc;
  for (let i = aturan.length - 1; i >= 0; i--) {
    const [kolom, arah] = aturan[i];
    insertionSort(hasil, (b) => (typeof b[kolom] === "number" ? b[kolom] : b[kolom].toLowerCase()), arah === 1);
  }

  const jumlah = hasil.length;
  const totalHal = Math.max(Math.ceil(jumlah / PER_HALAMAN), 1);
  const halaman = Math.min(Math.max(view.hal, 1), totalHal);
  const buku = hasil.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN);
  const awal = jumlah ? (halaman - 1) * PER_HALAMAN + 1 : 0;
  const akhir = jumlah ? awal + buku.length - 1 : 0;
  return { buku, jumlah, totalHal, halaman, halamanList: daftarHalaman(halaman, totalHal), awal, akhir };
}

function viewKatalog(view, k, kategoriList) {
  const opsiKategori = kategoriList.map((x) =>
    `<option value="${esc(x)}" ${x === view.kategori ? "selected" : ""}>${esc(x)}</option>`).join("");
  const opsiUrut = URUTAN_LABEL.map(([nilai, label]) =>
    `<option value="${nilai}" ${nilai === view.urut ? "selected" : ""}>${label}</option>`).join("");

  const kartu = k.buku.map((b) => `
        <article class="book-card">
            <div class="cover ${COVER[(b.id - 1) % 4]}">
                <span>${esc(b.judul.toUpperCase())}</span>
                <small>${esc(b.penulis.toUpperCase())}</small>
            </div>
            <div class="book-info">
                <h3>${esc(b.judul)}</h3>
                <p>${esc(b.penulis)}</p>
                <span class="tag">${esc(b.kategori)}</span>
                <div class="book-bottom">
                    <b>Stok: ${b.stok}/${b.total}</b>
                    ${b.stok > 0 ? '<span class="status available">Tersedia</span>' : '<span class="status borrowed">Dipinjam</span>'}
                </div>
                <div class="book-actions">
                    <form data-form="hapus-buku" data-id="${b.id}">
                        <button class="btn-mini danger" type="submit">Hapus</button>
                    </form>
                </div>
            </div>
        </article>`).join("");

  const isi = k.buku.length
    ? `<div class="book-grid">${kartu}\n    </div>`
    : '<p class="empty">Tidak ada buku yang cocok dengan pencarian.</p>';

  const link = (n, kelas, teks) =>
    `<a href="#buku" data-hal="${n}" class="${kelas}">${teks}</a>`;
  const nomor = k.halamanList.map((n) => n === null
    ? '<span class="dots">…</span>'
    : link(n, n === k.halaman ? "page-active" : "", n)).join("\n            ");

  return `
<section id="buku" class="panel">
    <div class="panel-head">
        <div>
            <h2>📖 Katalog Buku</h2>
            <p>Jelajahi dan kelola koleksi perpustakaan</p>
        </div>
        <button class="primary" type="button" data-open="dlg-buku">＋ Tambah Buku</button>
    </div>

    <form class="toolbar" data-form="katalog">
        <label class="search">
            <span>⌕</span>
            <input type="search" name="q" value="${esc(view.q)}" placeholder="Cari judul, penulis, atau kategori...">
        </label>
        <select name="kategori">
            <option value="">Semua Kategori</option>
            ${opsiKategori}
        </select>
        <select name="urut">
            ${opsiUrut}
        </select>
        <button class="outline" type="submit">⌕ Cari</button>
    </form>

    ${isi}

    <div class="pagination">
        <span>${k.jumlah ? `Menampilkan ${k.awal}-${k.akhir} dari ${fAngka(k.jumlah)} buku` : "0 buku"}</span>
        <div>
            ${link(k.halaman - 1, k.halaman <= 1 ? "off" : "", "‹")}
            ${nomor}
            ${link(k.halaman + 1, k.halaman >= k.totalHal ? "off" : "", "›")}
        </div>
    </div>
</section>`;
}
