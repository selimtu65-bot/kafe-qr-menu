document.addEventListener("DOMContentLoaded", function () {
    const filtreButonlari = document.querySelectorAll(".filtre-btn");
    const kategoriBolumleri = document.querySelectorAll(".kategori-bolumu");
    const aramaInput = document.getElementById("urun-arama");
    const urunKartlari = document.querySelectorAll(".urun-karti");

    if (filtreButonlari.length > 0) {
        filtreButonlari.forEach(function (buton) {
            buton.addEventListener("click", function () {
                filtreButonlari.forEach(function (btn) {
                    btn.classList.remove("aktif");
                });
                buton.classList.add("aktif");

                const secilenKategori = buton.getAttribute("data-kategori");

                kategoriBolumleri.forEach(function (bolum) {
                    const bolumKategorisi = bolum.getAttribute("data-kategori");
                    if (secilenKategori === "tumu" || secilenKategori === bolumKategorisi) {
                        bolum.style.display = "block";
                    } else {
                        bolum.style.display = "none";
                    }
                });
            });
        });
    }

    if (aramaInput) {
        aramaInput.addEventListener("input", function () {
            const arananMetin = aramaInput.value.toLowerCase().trim();

            urunKartlari.forEach(function (kart) {
                const urunAdi = kart.querySelector("h3").textContent.toLowerCase();
                const urunAciklama = kart.querySelector("p").textContent.toLowerCase();

                if (urunAdi.includes(arananMetin) || urunAciklama.includes(arananMetin)) {
                    kart.style.display = "flex";
                } else {
                    kart.style.display = "none";
                }
            });
        });
    }
});