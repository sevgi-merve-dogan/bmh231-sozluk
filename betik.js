let kavramlar = [];

const durum = document.getElementById("durum");

async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        durum.textContent = "";
    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi, lütfen sayfayı yenileyin. (" + hata.message + ")";
    }
}

kavramlariYukle();
