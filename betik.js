let kavramlar = [];
let secilenHafta = "Tümü";

const durum = document.getElementById("durum");
const kartlar = document.getElementById("kartlar");
const arama = document.getElementById("arama");
const dugmeler = document.querySelectorAll(".haftalar button");

async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) throw new Error("HTTP " + yanit.status);
        kavramlar = await yanit.json();
        durum.textContent = "";
        filtrele();
    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi, lütfen sayfayı yenileyin. (" + hata.message + ")";
    }
}

function kartlariCiz(liste) {
    kartlar.innerHTML = "";

    liste.forEach(function (kavram) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim + " ";

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;
        baslik.appendChild(ingilizce);

        const etiket = document.createElement("p");
        etiket.className = "etiket";
        etiket.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek gizli";
        const kalin = document.createElement("strong");
        kalin.textContent = "Örnek: ";
        ornek.appendChild(kalin);
        ornek.append(kavram.ornek);

        const ornekDugmesi = document.createElement("button");
        ornekDugmesi.textContent = "Örneği göster";
        ornekDugmesi.addEventListener("click", function () {
            const gizlendi = ornek.classList.toggle("gizli");
            if (gizlendi) {
                ornekDugmesi.textContent = "Örneği göster";
            } else {
                ornekDugmesi.textContent = "Örneği gizle";
            }
        });

        kart.appendChild(baslik);
        kart.appendChild(etiket);
        kart.appendChild(tanim);
        kart.appendChild(ornekDugmesi);
        kart.appendChild(ornek);
        kartlar.appendChild(kart);
    });
}

function filtrele() {
    const aranan = arama.value.toLocaleLowerCase("tr");

    const sonuc = kavramlar.filter(function (kavram) {
        const terim = kavram.terim.toLocaleLowerCase("tr");
        const tanim = kavram.tanim.toLocaleLowerCase("tr");
        const aramaUygun = terim.includes(aranan) || tanim.includes(aranan);
        const haftaUygun = secilenHafta == "Tümü" || secilenHafta == "Hafta " + kavram.hafta;
        return aramaUygun && haftaUygun;
    });

    if (sonuc.length == 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
    } else {
        durum.textContent = sonuc.length + " kavram gösteriliyor";
    }

    kartlariCiz(sonuc);
}

arama.addEventListener("input", filtrele);

dugmeler.forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        secilenHafta = dugme.textContent;
        dugmeler.forEach(function (d) {
            d.classList.remove("secili");
        });
        dugme.classList.add("secili");
        filtrele();
    });
});

kavramlariYukle();
