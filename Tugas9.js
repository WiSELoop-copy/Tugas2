const skorPemain = 
[{nama: "QarlTzyy", skor: 1000},
    {nama: "DappTzyy", skor: 670},
    {nama: "Rafsan.", skor: 400},
    {nama: "RaffTzyy", skor:780},
    {nama: "GanTzyy", skor: 900},
    {nama: "F9", skor: 500}
];
function prosesLeaderboard(skorPemain) {
    let hasilLeaderboard = [];
    for (let i = 0; i < skorPemain.length; i++) {
        let tier = "";
    
    if (skorPemain[i].skor >= 900) {
        tier = "Gold Tier"
    } else if (skorPemain[i].skor >= 700 && skorPemain[i].skor <= 899) {
        tier = "Silver Tier"
    } else {
        tier = "Bronze Tier"
    }
    hasilLeaderboard[hasilLeaderboard.length] = {
        nama: skorPemain[i].nama,
        skor: skorPemain[i].skor,
        tier: tier
    };
} 
return hasilLeaderboard;
}
console.log(prosesLeaderboard(skorPemain));
