// Dialog form: tambah buku, tambah anggota, pinjam buku.

function viewDialogs(kategoriList, semuaAnggota, semuaBuku) {
  return `
<dialog id="dlg-buku">
    <form class="form" data-form="tambah-buku">
        <h3>＋ Tambah Buku</h3>
        <label>Judul <input name="judul" required></label>
        <label>Penulis <input name="penulis" required></label>
        <label>Kategori <input name="kategori" list="daftar-kategori" required></label>
        <datalist id="daftar-kategori">
            ${kategoriList.map((k) => `<option value="${esc(k)}">`).join("")}
        </datalist>
        <label>Jumlah eksemplar <input name="jumlah" type="number" min="1" value="1" required></label>
        <div class="form-actions">
            <button type="button" class="outline" data-close>Batal</button>
            <button class="primary" type="submit">Simpan</button>
        </div>
    </form>
</dialog>

<dialog id="dlg-anggota">
    <form class="form" data-form="tambah-anggota">
        <h3>＋ Tambah Anggota</h3>
        <label>Nama lengkap <input name="nama" required></label>
        <label>Tipe
            <select name="tipe">
                <option>Mahasiswa</option>
                <option>Umum</option>
            </select>
        </label>
        <div class="form-actions">
            <button type="button" class="outline" data-close>Batal</button>
            <button class="primary" type="submit">Simpan</button>
        </div>
    </form>
</dialog>

<dialog id="dlg-pinjam">
    <form class="form" data-form="pinjam">
        <h3>＋ Pinjam Buku</h3>
        <label>Anggota
            <select name="anggota_id" required>
                ${semuaAnggota.map((a) => `<option value="${a.id}">${esc(a.nama)} (${esc(a.kode)})</option>`).join("")}
            </select>
        </label>
        <label>Buku
            <select name="buku_id" required>
                ${semuaBuku.map((b) => `<option value="${b.id}">${esc(b.judul)} — ${b.stok ? "stok " + b.stok : "habis, masuk antrean"}</option>`).join("")}
            </select>
        </label>
        <div class="form-actions">
            <button type="button" class="outline" data-close>Batal</button>
            <button class="primary" type="submit">Proses</button>
        </div>
    </form>
</dialog>`;
}
