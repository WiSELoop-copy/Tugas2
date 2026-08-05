const targetKalori = 1500;

function evaluasiAsupanKalori(asupanKalori) {
    for (let i = 0; i < asupanKalori.length; i++) {
        if (asupanKalori[i] > targetKalori) {
            console.log(`Asupan kalori hari ${i + 1} melebihi target: ${asupanKalori[i]} kalori`);
        } else if (asupanKalori[i] < targetKalori) {
            console.log(`Asupan kalori hari ${i + 1} kurang dari target: ${asupanKalori[i]} kalori`);
        } else {
            console.log(`Asupan kalori hari ${i + 1} sesuai dengan target: ${asupanKalori[i]} kalori`);
        }
    }
}
evaluasiAsupanKalori([1600, 1400, 1500, 1700, 1300]);
