const PlatNomor = [2909, 5678, 4311, 4567, 5284];
const tanggal = 25;
function filterParkirGanjilGenap(platNomor, tanggal) {
    let KendaraanYangDizinkan = [];
    for (let i = 0; i < platNomor.length; i++) {
        if (tanggal % 2 === 0 && platNomor[i] % 2 === 0) {
            KendaraanYangDizinkan.push(platNomor[i]);
        } else if (tanggal % 2 !== 0 && platNomor[i] % 2 !== 0) {
            KendaraanYangDizinkan.push(platNomor[i]);
        }
    }
    return KendaraanYangDizinkan;
}
console.log(filterParkirGanjilGenap(PlatNomor, tanggal));