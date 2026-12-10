// Peminjaman terbaru dan daftar anggota.

function viewPeminjaman(pinjaman) {
  const baris = pinjaman.map((p) => `
                <tr>
                    <td>${esc(p.nama)}</td>
                    <td>${esc(p.judul)}</td>
                    <td>${fTgl(p.tgl)}</td>
                    <td><span class="status ${p.kelas}">${p.status}</span></td>
                    <td>${p.aktif
    ? `<form data-form="kembali" data-id="${p.id}"><button class="btn-mini" type="submit">Kembalikan</button></form>`
    : "–"}</td>
                </tr>`).join("");
  const isi = pinjaman.length ? `
        <table>
            <thead>
                <tr><th>Anggota</th><th>Buku</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr>
            </thead>
            <tbody>${baris}
            </tbody>
        </table>` : '<p class="empty">Belum ada peminjaman.</p>';
  return `
<section id="peminjaman" class="panel">
    <div class="panel-head">
        <div>
            <h2>📋 Peminjaman Terbaru</h2>
            <p>Aktivitas peminjaman buku</p>
        </div>
        <div class="head-actions">
            <button class="primary" type="button" data-open="dlg-pinjam">＋ Pinjam</button>
            <a href="#laporan" class="link">Lihat semua →</a>
        </div>
    </div>
    <div class="table-wrap">${isi}
    </div>
</section>`;
}

function viewAnggota(anggota) {
  const warna = ["", "pink", "yellow"];
  const isi = anggota.length ? anggota.map((a, i) => `
        <div class="member">
            <div class="mini-avatar ${warna[i % 3]}">${esc(fInisial(a.nama))}</div>
            <div>
                <b>${esc(a.nama)}</b>
                <small>${esc(a.kode)} · ${esc(a.tipe)}</small>
            </div>
            <span class="member-state">Aktif</span>
        </div>`).join("") : '<p class="empty">Belum ada anggota.</p>';
  return `
<section id="anggota" class="panel">
    <div class="panel-head">
        <div>
            <h2>👥 Anggota Aktif</h2>
            <p>Anggota terbaru perpustakaan</p>
        </div>
        <div class="head-actions">
            <button class="primary" type="button" data-open="dlg-anggota">＋ Anggota</button>
        </div>
    </div>
    <div class="member-list">${isi}
    </div>
</section>`;
}
