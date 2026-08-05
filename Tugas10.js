const daftarEmail = [{
    email: "user1@example.com"}, 
    {email: "elixiraEmail.com"}, 
    {email: "marcel@email.com"}, 
    {email: "soraEmail.com"}
]

function validasiDaftarEmail(daftarEmail) {
    let validEmail = [];
    for (let i = 0; i < daftarEmail.length; i++) {
        if (daftarEmail[i].email.includes("@")) {
            console.log(`Email ${daftarEmail[i].email} valid`);
        } else {
            console.log(`Email ${daftarEmail[i].email} tidak valid`);
        } 
    
    } 
    return validEmail;
    
    } console.log(validasiDaftarEmail(daftarEmail));
    