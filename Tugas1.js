let daftarHarga = [10000, 20000, 30000, 40000, 50000, 60000];
function hitungTotalBuku (daftarHarga) {
    let totalHarga = 0;
    for (let i = 0; i < daftarHarga.length; i++) {
        totalHarga += daftarHarga[i]; 
        }
        if (totalHarga > 150000) {
            totalHarga = totalHarga - (totalHarga * 0.15);
            console.log(`anda mendapat diskon 15% : ${totalHarga}`);
        } else {
            console.log(`tidak ada diskon`);
        }
        return totalHarga;
      
        }
        let total = hitungTotalBuku(daftarHarga);
        console.log(`Total harga buku: ${total}`);