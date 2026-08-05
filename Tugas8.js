const DaftarPasien = [
    {nama : "yishunshin", umur : 40},
    {nama : "baxia", umur : 60},
    {nama : "yuzhong", umur : 70},
    {nama : "batman", umur : 35},
    {nama : "yoyo", umur : 60}
];
function AntreanPasien(DaftarPasien) {
    const umurMin = 60;
    let hasilAntrean = [];
    for (let i = 0; i < DaftarPasien.length; i++) {
        let kategori = "";
        if (DaftarPasien[i].umur >= umurMin) {
            kategori = "prioritas";
        } else {
            kategori = "reguler";
        } 
        hasilAntrean[hasilAntrean.length] = {
            nama : DaftarPasien[i].nama,
            umur : DaftarPasien[i].umur,
            kategori : kategori
        }
    }
    return hasilAntrean;
    
    }
    console.log(AntreanPasien(DaftarPasien));