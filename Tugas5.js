const DaftarProduk = [{
    nama: "Buku Tulis",
    jumlahStok: 50
}, {
    nama: "Pensil",
    jumlahStok: 100
}, {
    nama: "Penghapus",
    jumlahStok: 75
}, {
    nama: "Penggaris",
    jumlahStok: 30
}, {
    nama: "Spidol",
    jumlahStok: 20
}];
const treshold = 30;

function cekRestockGudang(DaftarProduk) {
  let yangPerluRestock = [];
  for (let i = 0; i < DaftarProduk.length; i++) {
    if (DaftarProduk[i].jumlahStok < treshold === true) {
      console.log(`Produk ${DaftarProduk[i].nama} perlu di restock`);
    } else {
      console.log(`Produk ${DaftarProduk[i].nama} masih cukup`);
    } 
  }
  return yangPerluRestock;
}
console.log(cekRestockGudang(DaftarProduk));