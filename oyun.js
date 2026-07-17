let maksimumSayi = 50;

let gizliSayi =
Math.floor(Math.random() * maksimumSayi) + 1;

let deneme = 0;
let puan = 1000;
let rekor =
localStorage.getItem("rekor") || 0;

document.getElementById("rekor").textContent = rekor;

document.getElementById("puan").textContent = puan;

const tahminKutusu =
document.getElementById("tahminKutusu");
const tahminButonu =
document.getElementById("tahminButonu");
const bilgi =
document.getElementById("bilgi");
const mesaj =
document.getElementById("mesaj");
const yeniOyun =
document.getElementById("yeniOyun");
const seviye =
document.getElementById("seviye");
const dogruSes =
document.getElementById("dogruSes");
const yanlisSes =
document.getElementById("yanlisSes");

tahminButonu.addEventListener("click", function () {

    if (tahminKutusu.value == "") {
        mesaj.textContent = "Lütfen bir sayı gir!";
        return;
    }

deneme++;

    document.getElementById("deneme"). textContent = deneme;

    puan -= 50;
    if (puan < 0) {
        puan = 0;
    }

    document.getElementById("puan").textContent = puan;

let tahmin = Number(tahminKutusu.value);

if (tahmin < 1 || tahmin > maksimumSayi) {
    mesaj.textContent = "Lütfen 1 ile" + maksimumSayi 
    + " arasında bir sayı gir!";

    return
}

if (tahmin > gizliSayi) {
    mesaj.textContent = "Daha küçük bir sayı dene!";
    yanlisSes.currentTime = 0;
    yanlisSes.play().catch(err => console.log(err));
    
    mesaj.classList.remove("titres");
    void mesaj.offsetWidth;
    mesaj.classList.add("titres");
}

else if (tahmin < gizliSayi) {
    mesaj.textContent = "Daha büyük bir sayı dene!";
    yanlisSes.currentTime = 0;
    yanlisSes.play().catch(err => console.log(err));
    
    mesaj.classList.remove("titres");
    void mesaj.offsetWidth;
    mesaj.classList.add("titres");
}

else {
    mesaj.textContent = "🎉Tebrikler Doğru tahmin ettin.";

    mesaj.classList.remove("kazandi");
    void mesaj.offsetWidth;
    mesaj.classList.add("kazandi");

    document.body.style.backgroundColor = "#2ecc71";

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    dogruSes.currentTime = 0;
    dogruSes.play();
    

    if (puan > rekor) {
        rekor = puan;

        localStorage.setItem("rekor", rekor);

    document.getElementById("rekor").textContent = rekor;
    }
}

});

yeniOyun.addEventListener("click", function () {

    gizliSayi =
    Math.floor(Math.random() * 
    maksimumSayi ) + 1;

    deneme = 0;
    puan = 1000;

    document.getElementById("deneme").textContent = deneme;

    document.getElementById("puan").textContent = puan;

    tahminKutusu.value = "";

    mesaj.textContent = "Sonuç burada görünecek";

    document.body.style.backgroundColor = "#1e1e2f"
    
    bilgi.textContent ="1 ile  " + maksimumSayi + " arasında bir sayı tahmin et";
});

seviye.addEventListener("change", function () {

    if (seviye.selectedIndex == 0)
    {
        maksimumSayi = 50;
    }

    else if (seviye.selectedIndex == 1) 
        {
            maksimumSayi = 100;
    }

    else {
        maksimumSayi = 1000;
    }

    gizliSayi =
    Math.floor(Math.random() * maksimumSayi) + 1;
    
    bilgi.textContent =
    "1 ile " + maksimumSayi + " arasında bir sayı tahmin et";

})

seviye.selectedIndex = 0;
bilgi.textContent = "1 ile 50arasında bir sayı tahmin et";