const daftarMahasewa = [
    {
        nama: "gibran",
        IPK: 1.7,
        pendapatanOrangTua: 20000000
    }, {

        nama : "Honda",
        IPK : 3.5,
        pendapatanOrangTua : 5000000
    }, {

        nama : "Ninja",
        IPK : 4.0,
        pendapatanOrangTua : 500000
    },  {

        nama : "Tayo",
        IPK : 2.3,
        pendapatanOrangTua : 4000000
    },  
]

function seleksiMahasewa(daftarMahasewa) {
    for (let i = 0; i < daftarMahasewa.length; i++) {
        if (daftarMahasewa[i].IPK >= 3.5 && daftarMahasewa[i].pendapatanOrangTua <= 5000000) {
            console.log(`${daftarMahasewa[i].nama} lolos seleksi`);
            daftarMahasewa[i].status = "lolos";
        } else {
            console.log(`${daftarMahasewa[i].nama} tidak lolos seleksi`);
            daftarMahasewa[i].status = "tidak lolos";
        }
    }
    return daftarMahasewa;
}
let daftarLolos = seleksiMahasewa(daftarMahasewa);
console.log(daftarLolos);