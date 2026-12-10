// Pop riwayat aktivitas (Stack).

function aksiPopRiwayat() {
  const atas = new Stack(db).pop();
  return {
    flash: atas ? ["info", `Pop: “${atas.judul}” dihapus dari riwayat.`] : ["error", "Riwayat kosong."],
    anchor: "stack",
  };
}
