
function a() {
    const kolor = "rgb(" +
        Math.floor(Math.random() * 256) + "," +
        Math.floor(Math.random() * 256) + "," +
        Math.floor(Math.random() * 256) + ")";
    document.body.style.backgroundColor = kolor;
}
a();


const a3 = [
    ["Death", "Pionierzy gatunku z USA."],
    ["Cannibal Corpse", "Brutalny death metal z Florydy."],
    ["Morbid Angel", "Legenda amerykańskiej sceny."],
    ["Behemoth", "Polski blackened death metal."],
    ["Obituary", "Klasyczny death metal lat 90."]
];

const b = document.getElementById("b");


    function b1(lista) {

        b.innerHTML = "";  

for (let i = 0; i < lista.length; i++) {

       
        let div = document.createElement("div");
        div.className = "col-md-4 mb-3";

 
        div.innerHTML =
            "<div class='card'>" +
            "<div class='card-body'>" +
            "<h5>" + lista[i][0] + "</h5>" +
                    "<p>" + lista[i][1] + "</p>" +
                "</div>" +
            "</div>";


        b.appendChild(div);
    }
}


b1(a3);



document.getElementById("a2").addEventListener("input", function () {

    let tekst = this.value.toLowerCase();
    let nowaLista = [];

    for (let i = 0; i < a3.length; i++) {

        if (a3[i][0].toLowerCase().includes(tekst)) {
            nowaLista.push(a3[i]);
        }
    }

    b1(nowaLista);
});


function d() {
    const login = document.getElementById("c").value.trim();
    const komunikat = document.getElementById("c1");

    if (login === "") {
        komunikat.textContent = "Wpisz login!";
        komunikat.className = "text-danger";
    } else {
        komunikat.textContent = "Witaj " + login + "!";
        komunikat.className = "text-success";
    }
}


const e1 = [
    "Polska scena death metalowa jest znana na całym świecie.",
    "Death metal ma wiele podgatunków, np. techniczny i melodyjny death metal.",
    "W death metalu popularne są bardzo szybkie partie perkusji – blast beaty.Metal nigdy nie umiera.",
    "Floryda była jednym z najważniejszych miejsc rozwoju death metalu."
];

const los = Math.floor(Math.random() * e1.length);
document.getElementById("e").textContent = e1[los];