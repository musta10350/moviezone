// Movie Zone - küçük JavaScript eklentileri
// Sitenin görünümü ve menüsü tamamen HTML + CSS ile çalışır.
// Burada sadece iki ek özellik var: film filtresi ve formun teşekkür mesajı.


// ---------- 1) Filmler sayfası: tür filtresi ve arama ----------

const filmler = document.querySelectorAll(".filmler .film");
const turDugmeleri = document.querySelectorAll(".tur");
const aramaKutusu = document.getElementById("arama");
const sonucYok = document.getElementById("sonuc-yok");

let seciliTur = "hepsi";

function filmleriFiltrele() {
    const aranan = aramaKutusu.value.toLocaleLowerCase("tr");
    let gorunenSayisi = 0;

    filmler.forEach(function (film) {
        const ad = film.querySelector("h3").textContent.toLocaleLowerCase("tr");
        const turler = film.dataset.tur;

        const turUygun = seciliTur === "hepsi" || turler.includes(seciliTur);
        const aramaUygun = ad.includes(aranan);

        if (turUygun && aramaUygun) {
            film.style.display = "";
            gorunenSayisi++;
        } else {
            film.style.display = "none";
        }
    });

    // Hiç film kalmadıysa "bulunamadı" yazısını göster
    sonucYok.style.display = gorunenSayisi === 0 ? "block" : "none";
}

// Bu kod sadece filmler sayfasında çalışsın (arama kutusu varsa)
if (aramaKutusu) {
    turDugmeleri.forEach(function (dugme) {
        dugme.addEventListener("click", function () {
            turDugmeleri.forEach(function (d) {
                d.classList.remove("secili");
            });
            dugme.classList.add("secili");
            seciliTur = dugme.dataset.tur;
            filmleriFiltrele();
        });
    });

    aramaKutusu.addEventListener("input", filmleriFiltrele);
}


// ---------- 2) İletişim sayfası: teşekkür mesajı ----------
// Alanların doğruluğunu tarayıcı HTML5 ile kendisi kontrol ediyor.
// Form ancak her şey doğruysa "submit" olur; o zaman mesajı gösteriyoruz.

const form = document.getElementById("iletisim-formu");

if (form) {
    form.addEventListener("submit", function (olay) {
        olay.preventDefault(); // Gerçek bir sunucu olmadığı için sayfa yenilenmesin

        const ad = document.getElementById("ad").value.trim().split(" ")[0];
        const mesaj = document.getElementById("basarili");

        mesaj.textContent = "Teşekkürler " + ad + ", önerin bana ulaştı. İzleyince haber vereceğim.";
        mesaj.style.display = "block";

        form.reset();
    });
}
